"""Kör i en tom arbetskatalog med kompilerad Ped-sim i src/ och maps.tar.gz.
Se BJORG-SIMULERING.md. Skriptet läser bara kartor och framställer simulerade data.
"""
import hashlib
from pathlib import Path
import subprocess
import sys
import tempfile
import os

from en_vag import summary
from tre_grenar import family_stats

HERE=Path(__file__).resolve().parent
PROGRAM=Path("src/ped-sim").resolve()
INTF=Path("src/interfere/nu_p_campbell.tsv").resolve()
MAP=Path("maps.tar.gz").resolve()


def make_map():
    import tarfile
    arc = MAP
    assert hashlib.sha256(arc.read_bytes()).hexdigest() == '673e5efd83b18428ce97251d33c3a310e4711c471b3231d1eccf210075703943'
    lengths=[]
    with tarfile.open(arc,'r:gz') as package, open('map.simmap','wb') as out:
        table={}
        for source in package:
            if source.name.endswith('.txt') and source.isfile() and 'chrX' not in source.name and source.name.split('/')[-1].startswith(('male_chr','female_chr')):
                table[source.name.split('/')[-1]] = package.extractfile(source).read().splitlines()[1:]
        out.write(b'#chr\tpos\tmale_cM\tfemale_cM\n')
        for chrom in range(1,23):
            male, female = [table[f'{s}_chr{chrom}.txt'] for s in ('male','female')]
            assert len(male)==len(female)
            for i,(a,b) in enumerate(zip(male,female)):
                m,f=a.split(),b.split()
                assert m[:2]==f[:2] and m[0]==f'chr{chrom}'.encode()
                out.write(b'\t'.join([m[0][3:],m[1],m[3],f[3]])+b'\n')
                if i==0: first=(float(m[3])+float(f[3]))/2
            lengths.append((float(m[3])+float(f[3]))/2-first)
    assert len(lengths)==22 and abs(sum(lengths)-3346.29889)<0.0001
    assert hashlib.sha256(Path('map.simmap').read_bytes()).hexdigest()=='e5cf4af7f914f9d675c3e3c5d7648775aefd456710dcab826195148ee7aadae1'


def execute(job, trial, seed, reps, analyze, filename, output):
    # Kontrollera stamtavlan i den lilla körningen. Underlaget för varje modell
    # i den större körningen är fem omgångar med 2 000 familjer vardera.
    definition=(HERE/(job+'.def')).read_text()
    assert definition.count(' 2000 ')==definition.count('def ')
    def run(stem,text,s,extra):
        Path(stem+'.def').write_text(text)
        subprocess.run([PROGRAM,'-d',stem+'.def','-m','map.simmap','-o',stem,
                        '--intf',INTF,'--seed',str(s)]+extra,check=True)
    run(trial,definition.replace(' 2000 ',f' {reps} '),seed,['--fam'])
    runs=[]
    for i in range(5):
        stem=job+str(i)
        run(stem,definition,seed+i,[])
        runs.append(stem+'.seg')
    analyze(output/filename,runs)
    for name in runs:
        Path(name).unlink()


if __name__=='__main__':
    if len(sys.argv)!=2 or not PROGRAM.is_file() or not MAP.is_file():
        raise SystemExit('Ange en ny resultatmapp och kör från katalogen med src/ped-sim och maps.tar.gz.')
    output=Path(sys.argv[1]).resolve()
    output.mkdir()
    assert hashlib.sha256(INTF.read_bytes()).hexdigest()=='825648443c400c89103295dc0a29804c969164c54e2570a3084403bb778ca1a1'
    cwd=Path.cwd()
    with tempfile.TemporaryDirectory() as work:
        try:
            os.chdir(work)
            make_map()
            execute('batch','trial',452891,2,summary,'resultat.csv',output)
            execute('hel','familj',51517,1,family_stats,'familjer.csv',output)
        finally:
            os.chdir(cwd)
