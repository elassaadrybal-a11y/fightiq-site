# Fight IQ site update 10: fix the "Blocking Route" error on the order page
# (newer Next.js wants pages that read the database to say they run on every request).
# Run from ~/Desktop/fightiq-site
import pathlib

path = pathlib.Path("app/order/[id]/page.tsx")
if not path.exists():
    print("  FAIL app/order/[id]/page.tsx: file not found")
else:
    s = path.read_text()
    if "await connection()" in s:
        print("  ok   order page (already fixed)")
    else:
        anchor = "  const { id } = await params;"
        if s.count(anchor) != 1:
            print("  FAIL order page: couldn't find where to add the fix")
        else:
            s = s.replace(anchor, "  await connection(); // always run on request, never prerendered\n" + anchor)
            s = s.replace('import { Suspense } from "react";', 'import { Suspense } from "react";\nimport { connection } from "next/server";', 1)
            if 'import { connection } from "next/server";' not in s:
                s = 'import { connection } from "next/server";\n' + s
            path.write_text(s)
            print("  ok   order page fixed")
