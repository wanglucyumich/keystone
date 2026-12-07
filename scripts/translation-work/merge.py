# Merge chunk files (/home/claude/tr/<lang>_<chunk>.json, JSON arrays) into full/<lang>.json
import json, glob, os, sys
src=json.load(open('/home/claude/tr/source.json'))
SIZE=110
out_dir='/home/claude/keystone-repo/src/app/(frontend)/i18n/full'
for lang in ['es','zh','vi','ar','fr','ko','tl','ru','ht','pt','hi','ur','bn','ja']:
    path=f'{out_dir}/{lang}.json'
    full=json.load(open(path))
    for f in sorted(glob.glob(f'/home/claude/tr/{lang}_*.json')):
        c=int(os.path.basename(f).split('_')[1].split('.')[0])
        arr=json.load(open(f))
        exp=src[c*SIZE:(c+1)*SIZE]
        if len(arr)!=len(exp):
            print('LENGTH MISMATCH',f,len(arr),len(exp)); continue
        for en,tr in zip(exp,arr): full[en]=tr
    json.dump(full,open(path,'w'),ensure_ascii=False,indent=1); open(path,'a').write('\n')
print('merged')
