#!/usr/bin/env bash
# 청운나래 검색 가격표 → GitHub Pages 게시 (저장소가 이미 존재할 때 실행)
# 저장소 생성은 GitHub App 권한(administration/repository_creation)이 없어 불가 →
# 사용자가 github.com/new 에서 빈 저장소 millerdraft95-sys/cheongunnarae (Public)를 만든 뒤 이 스크립트 실행.
set -u
OWNER=millerdraft95-sys
REPO=cheongunnarae
SRC="/workspace/downloads/청운나래-상품가격표-검색-모바일.html"
WORK=/workspace/work/cheongunnarae

echo "== 1. 저장소 접근 확인 =="
if ! gh api "repos/$OWNER/$REPO" --jq '.full_name' 2>/dev/null; then
  echo "!! 저장소에 접근할 수 없습니다. (없거나 Pickle 앱에 이 저장소 접근 권한이 없음)"
  exit 2
fi

echo "== 2. index.html 준비 (원본 그대로) =="
mkdir -p "$WORK"
cp -f "$SRC" "$WORK/index.html"

echo "== 3. 커밋 & 푸시 =="
cd "$WORK"
git init -b main -q 2>/dev/null || true
git config user.name "$OWNER"
git config user.email "$OWNER@users.noreply.github.com"
git add -A index.html
git diff --cached --quiet || git commit -q -m "청운나래 상품 가격표 (검색 기능 포함) 모바일 웹페이지"
git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/$OWNER/$REPO.git"
git push -u origin main 2>&1

echo "== 4. Pages 활성화 (이미 켜져 있으면 갱신) =="
gh api -X POST "repos/$OWNER/$REPO/pages" \
  -f 'source[branch]=main' -f 'source[path]=/' 2>&1 \
  || gh api -X PUT "repos/$OWNER/$REPO/pages" \
       -f 'source[branch]=main' -f 'source[path]=/' 2>&1

echo "== 5. 빌드 상태 =="
for i in $(seq 1 20); do
  s=$(gh api "repos/$OWNER/$REPO/pages" --jq '.status,.html_url' 2>/dev/null | tr '\n' ' ')
  echo "[$i] $s"
  case "$s" in *built*) break;; esac
  sleep 15
done
gh api "repos/$OWNER/$REPO/pages/builds/latest" --jq '{status,created_at,updated_at,error}' 2>&1
