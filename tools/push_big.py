#!/usr/bin/env python3
"""Schiebt einzelne grosse Dateien ueber die GitHub-Contents-API (Composio) hoch.

Die Batch-Route hat ein Payload-Limit; der Blob-Weg braucht ein PAT, das die
Composio-Session nicht rausgibt. Contents-API kann ~1 MB base64 pro Aufruf.

  push_big.py <repo-relativer-dateipfad> [<lokaler-pfad>]
"""
import base64, json, os, re, subprocess, sys, tempfile

KEY = ""
for line in open("/data/composio_env.env"):
    if line.startswith("MCP_COMPOSIO_API_KEY="):
        KEY = line.split("=", 1)[1].strip()
URL = "https://connect.composio.dev/mcp"


def rpc(tool, args):
    payload = {"jsonrpc": "2.0", "id": 1, "method": "tools/call",
               "params": {"name": tool, "arguments": args}}
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as fh:
        json.dump(payload, fh)
        tmp = fh.name
    try:
        p = subprocess.run(["curl", "-s", URL, "-H", "Authorization: Bearer " + KEY,
                            "-H", "Content-Type: application/json",
                            "-H", "Accept: application/json, text/event-stream",
                            "--data-binary", "@" + tmp], capture_output=True, text=True)
    finally:
        os.unlink(tmp)
    for m in re.finditer(r"data: (\{.*?)\n", p.stdout):
        try:
            d = json.loads(m.group(1))
        except Exception:
            continue
        return d.get("result", {}).get("content", [{}])[0].get("text", "")
    return p.stdout[:300]


def put(path, local, owner, repo):
    b = base64.b64encode(open(local, "rb").read()).decode()
    args = {"owner": owner, "repo": repo, "path": path, "message": f"Add {path}",
            "content": b, "branch": "main"}
    out = rpc("COMPOSIO_MULTI_EXECUTE_TOOL", {"tools": [{
        "tool_slug": "GITHUB_CREATE_OR_UPDATE_FILE_CONTENTS", "arguments": args}]})
    ok = '"successful": true' in out or '"successful":true' in out
    print(("ok   " if ok else "FEHLER ") + path + ("" if ok else " " + out[:180]),
          flush=True)
    return ok


def main():
    owner, repo = sys.argv[1], sys.argv[2]
    pairs = [p.split("=", 1) for p in sys.argv[3:]]
    bad = 0
    for path, local in pairs:
        if not put(path, local, owner, repo):
            bad += 1
    print(f"{len(pairs) - bad}/{len(pairs)} ok")
    sys.exit(0 if bad == 0 else 1)


if __name__ == "__main__":
    main()
