#!/usr/bin/env python3
"""Assign Beardline build 1 to a TestFlight internal group and verify.

Run AFTER upload_ipa.py completes and Apple's processing is VALID.
- Finds (or creates) the internal beta group "Internal Testers" for THIS app.
- Ensures Hassan's betaTester record (ithassen@icloud.com) is in the group.
  NOTE: internal-group testers must be App Store Connect users; Hassan is
  the account holder, so his record should exist. If Apple rejects adding
  him, this script prints the API error verbatim — that is the blocked step.
- POSTs the build to the group's builds relationship and verifies by
  listing the group's builds.

APP_ID comes from the BEARDLINE_APP_ID env var (the ASC app id, visible in
the app's App Store Connect URL once the record exists).
No secrets embedded; the ASC .p8 key is read from disk at runtime.
"""
import json
import os
import time

import jwt
import requests

BASE = "https://api.appstoreconnect.apple.com"
KEY_ID = "35F5X9BR7F"
ISSUER_ID = "371cb86e-f700-4728-aa98-3545c34cf6cc"
KEY_PATH = os.path.expanduser("~/workspace/focera-expo/cert/AuthKey_35F5X9BR7F.p8")
APP_ID = os.environ.get("BEARDLINE_APP_ID", "")
GROUP_NAME = "Internal Testers"
TESTER_EMAIL = "ithassen@icloud.com"
TESTER_FIRST = "Hassen"
TESTER_LAST = "Hassen"
SHORT_VERSION = "1.0.0"
BUNDLE_VERSION = "1"


def make_token():
    with open(KEY_PATH) as f:
        key = f.read()
    now = int(time.time())
    payload = {"iss": ISSUER_ID, "iat": now, "exp": now + 19 * 60,
               "aud": "appstoreconnect-v1"}
    return jwt.encode(payload, key, algorithm="ES256",
                      headers={"kid": KEY_ID, "typ": "JWT"})


def call(method, path, body=None, params=None, ok=(200, 201, 204)):
    url = path if path.startswith("http") else BASE + path
    headers = {"Authorization": f"Bearer {make_token()}",
               "Content-Type": "application/json"}
    r = requests.request(method, url, headers=headers,
                         json=body if body is not None else None,
                         params=params, timeout=120)
    if r.status_code not in ok:
        print(f"ERROR {method} {path} -> {r.status_code}")
        print(r.text[:3000])
        raise SystemExit(1)
    return r.json() if r.text else {}


def find_or_create_group():
    groups = call("GET", f"/v1/apps/{APP_ID}/betaGroups", params={"limit": 50})
    for g in groups.get("data", []):
        a = g.get("attributes", {})
        if a.get("isInternalGroup") and a.get("name") == GROUP_NAME:
            print(f"Found internal group '{GROUP_NAME}' id={g['id']}")
            return g["id"]
    body = {"data": {
        "type": "betaGroups",
        "attributes": {"name": GROUP_NAME, "isInternalGroup": True},
        "relationships": {"app": {"data": {"type": "apps", "id": APP_ID}}},
    }}
    resp = call("POST", "/v1/betaGroups", body)
    gid = resp["data"]["id"]
    print(f"Created internal group '{GROUP_NAME}' id={gid}")
    return gid


def ensure_tester(group_id):
    testers = call("GET", "/v1/betaTesters",
                   params={"filter[email]": TESTER_EMAIL, "limit": 10})
    data = testers.get("data", [])
    if data:
        tester_id = data[0]["id"]
        print(f"Found betaTester {TESTER_EMAIL} id={tester_id}")
    else:
        body = {"data": {
            "type": "betaTesters",
            "attributes": {"firstName": TESTER_FIRST, "lastName": TESTER_LAST,
                           "email": TESTER_EMAIL, "inviteType": "EMAIL"},
        }}
        resp = call("POST", "/v1/betaTesters", body)
        tester_id = resp["data"]["id"]
        print(f"Created betaTester {TESTER_EMAIL} id={tester_id}")
    members = call("GET", f"/v1/betaGroups/{group_id}/betaTesters",
                   params={"limit": 200})
    if any(t["id"] == tester_id for t in members.get("data", [])):
        print("Tester already in the group.")
        return
    body = {"data": [{"type": "betaTesters", "id": tester_id}]}
    call("POST", f"/v1/betaGroups/{group_id}/relationships/betaTesters", body)
    print("Tester added to the group.")


def main():
    if not APP_ID:
        print("BEARDLINE_APP_ID is not set. Create the Beardline app record "
              "in App Store Connect first, then rerun with the env var set.")
        raise SystemExit(2)

    builds = call("GET", f"/v1/apps/{APP_ID}/builds", params={"limit": 50})
    target = None
    for b in builds.get("data", []):
        a = b.get("attributes", {})
        if a.get("version") == BUNDLE_VERSION:
            target = b
            break
    if not target:
        print(f"Build {BUNDLE_VERSION} not found among app builds yet.")
        raise SystemExit(2)
    a = target["attributes"]
    print(f"Found build id={target['id']} version={a.get('version')} "
          f"processingState={a.get('processingState')} "
          f"uploaded={a.get('uploadedDate')}")
    if a.get("processingState") != "VALID":
        print("Build is not VALID yet; assign after processing completes.")
        raise SystemExit(3)

    group_id = find_or_create_group()
    ensure_tester(group_id)

    body = {"data": [{"type": "builds", "id": target["id"]}]}
    call("POST", f"/v1/betaGroups/{group_id}/relationships/builds", body)
    print(f"POSTed build {BUNDLE_VERSION} to beta group {group_id}")

    group_builds = call("GET", f"/v1/betaGroups/{group_id}/builds",
                        params={"limit": 50})
    versions = []
    found = False
    for b in group_builds.get("data", []):
        ba = b.get("attributes", {})
        versions.append(ba.get("version"))
        if b["id"] == target["id"]:
            found = True
    print(f"Group builds now: {sorted(v for v in versions if v)}")
    print(f"RESULT build {BUNDLE_VERSION} assigned to Internal Testers: {found}")
    if not found:
        raise SystemExit(4)


if __name__ == "__main__":
    main()
