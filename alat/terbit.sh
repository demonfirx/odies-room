#!/bin/sh
# terbit.sh : build the site, add the watch page, then push the result to the gh-pages branch (the live address)
set -e; cd "$(dirname "$0")/.."; npx vite build >/dev/null; touch dist/.nojekyll
[ -f video/keluaran/web/odies-room.mp4 ] && mkdir -p dist/watch && cp video/watch.html dist/watch/index.html && cp video/keluaran/web/* dist/watch/
U=$(git remote get-url origin); N=$(git config user.name); M=$(git config user.email); cd dist; rm -rf .git; git init -q -b gh-pages; git config core.autocrlf false; git add -A
git -c user.name="$N" -c user.email="$M" commit -qm "Publish site"; git push -qf "$U" gh-pages; rm -rf .git; echo "published"
