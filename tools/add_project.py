"""Usage: python tools/add_project.py add | delete <id> | list"""
import json, sys, re, pathlib
F = pathlib.Path(__file__).parent.parent / "data" / "projects.json"
d = json.loads(F.read_text(encoding="utf-8")); P = d["projects"]
cmd = sys.argv[1] if len(sys.argv) > 1 else "list"
if cmd == "add":
    t = input("Title: ")
    P.append({"id": re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-"), "title": t, "summary": input("Summary: "),
      "category": input("Category (Software/AI/Data Science/Data Engineering/Deep Learning): "),
      "tags": [x.strip() for x in input("Tags (comma separated): ").split(",") if x.strip()],
      "year": int(input("Year: ")), "status": input("Status (completed/in progress): "), "featured": False,
      "links": {"github": input("GitHub URL: "), "demo": input("Demo URL: "), "writeup": ""}})
elif cmd == "delete":
    P[:] = [p for p in P if p["id"] != sys.argv[2]]
for p in P: print(p["id"], "-", p["title"])
F.write_text(json.dumps(d, indent=2, ensure_ascii=False), encoding="utf-8")
