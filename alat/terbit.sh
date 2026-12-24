#!/bin/sh
# terbit.sh : build the site, then push the result to the gh-pages branch (the live address)
set -e; cd "$(dirname "$0")/.."; npx vite build >/dev/null; touch dist/.nojekyll
U=$(git remote get-url origin); N=$(git config user.name); M=$(git config user.email); cd dist; rm -rf .git; git init -q -b gh-pages; git config core.autocrlf false; git add -A
git -c user.name="$N" -c user.email="$M" commit -qm "Terbitkan situs"; git push -qf "$U" gh-pages; rm -rf .git; echo "terkirim"
