"""Generate V10 from atlas JSON plus the unmodified V9 archival pages."""
import json,sys,os
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from pypdf import PdfReader,PdfWriter
from xml.sax.saxutils import escape
from PIL import Image
data=json.load(open(sys.argv[1])); v9=sys.argv[2]; dest=sys.argv[3]
W,H=A4; M=40; green='#31594f'; brown='#4b4338'; cream='#f7f3e9'; pale='#e4ebe4'
temp='/tmp/xiii-v10-current.pdf'; c=canvas.Canvas(temp,pagesize=A4,pageCompression=1)
c.setTitle('De fil en aiguille — Collection XIIIe siècle V10')
c.setAuthor('De fil en aiguille')
n=0
def text(s,x,y,width=515,size=11,leading=None,color=brown,bold=False):
 p=Paragraph(escape(str(s)),ParagraphStyle('p',fontName='Helvetica-Bold' if bold else 'Helvetica',fontSize=size,leading=leading or size*1.35,textColor=HexColor(color)))
 _,h=p.wrap(width,1000);p.drawOn(c,x,y-h);return y-h
def page(title,sub):
 global n
 n+=1;c.setFillColor(HexColor(cream));c.rect(0,0,W,H,fill=1,stroke=0)
 c.setFillColor(HexColor(green));c.rect(0,H-11,W,11,fill=1,stroke=0)
 text('DE FIL EN AIGUILLE  /  COLLECTION XIIIe SIÈCLE',M,H-30,size=9,color=green,bold=True)
 y=text(title,M,H-56,size=23,leading=27,color=green,bold=True)
 y=text(sub,M,y-8,size=11,color=brown)
 c.setStrokeColor(HexColor('#b8c2b5'));c.line(M,35,W-M,35)
 text('V10  •  30 décembre 2026  •  Projet en cours d’écriture',M,28,size=8,color=green)
 c.setFont('Helvetica',8);c.drawRightString(W-M,19,str(n))
 return y-20
def finish():c.showPage()
def section(title,body,y):
 y=text(title,M,y,size=14,color=green,bold=True);return text(body,M,y-7)-18
def img(path,x,y,w,h):
 c.drawImage(path,x,y,width=w,height=h,preserveAspectRatio=True,anchor='c',mask='auto')
y=page('Collection XIIIe siècle — V10','Dossier de conception et atlas technique | Mise à jour 1.7.0')
for title,body in [
 ('27 patrons personnalisables','La collection couvre la chemise et la cotte, les braies, trois variantes de chausses, quatre surcots, trois tabliers, trois manteaux, huit coiffes et trois accessoires. Chaque planche présente les pièces issues du calculateur, le nombre de coupes, les dimensions hors tout et des estimations de métrage.'),
 ('Gradation non homothétique','Choisir la fiche réelle de référence L femme ou L homme dans Mes fiches. Renseigner les mesures complémentaires. M et XL sont calculées un cran au-dessous ou au-dessus. Aucune mensuration privée n’est publiée. Les chiffres de cet atlas sont fictifs et ne sont pas des tailles commerciales.'),
 ('Échelle et validation','Les dessins de cet atlas sont réduits à des fins d’explication. Pour découper, imprimer le patron A4 ou A0 généré par le calculateur, à 100 %, et contrôler le carré étalon de 5 × 5 cm. Faire une toile et noter les corrections sur chaque taille.'),
 ('Métrage','Toutes les quantités de coupe sont prises en compte sur une épaisseur. Le tableau utilise une laize utile après lavage de 110, 140 ou 150 cm, un retrait longitudinal de 5 % et une réserve de 10 cm par tissu. Ces réglages sont modifiables dans l’application.'),
 ('Lecture du dossier','P. 2 : gradation. P. 3 : métrage et essayages. P. 4–5 : quatre tenues illustrées. P. 6–32 : 27 planches techniques. Suite : V9 conservée en annexe d’archives ; les dispositions de calcul et statuts anciens sont remplacés par la V10.')
]:y=section(title,body,y)
finish()
y=page('Gradation M / L / XL','Un cran M = − ; un cran XL = +. Toutes les valeurs ci-dessous sont en cm.')
groups=[
 ('Corps', 'Poitrine, taille, bassin : 4 ; carrure : 1 ; biceps : 1,5 ; cou : 1 ; poignet : 0,5 ; bras : 1.'),
 ('Jambes et braies','Cuisse et mi-cuisse : 2 ; genou, sous-genou et mollet : 1,5 ; cheville : 0,5 ; passage talon : 1 ; fourche complète : 2.'),
 ('Surcots et garde-corps','Emmanchure : 1 ; tour de bout de manche : 1 ; poitrine/taille/bassin selon le premier groupe. Le tour de tête change de 1.'),
 ('Coiffes','Tour de tête, arcade, visage, tempes et trajet sous le menton : 1 ; profondeur, arc de sommet, trajet d’oreille, nuque et menton : 0,5.'),
 ('Dimensions non gradées','Longueur finie ou de jambe, hauteur des repères anatomiques, dimensions du pied (longueur, largeur, tour à l’avant), ampleur d’ourlet, laize, élasticité, aisance, marges et nombre de secteurs. Ces mesures peuvent être ajustées manuellement à chaque personne. Les objets rectangulaires de taille choisie restent identiques.'),
 ('Vérifications','Réévaluer les raccords et tester les mesures compatibles. Pour le pied, mesurer en charge et contrôler l’élasticité sur le biais réel. Pour surcot et garde-corps, relever les tours sur les couches inférieures. Une progression de mensurations n’est pas une garantie de bien-aller.')
]
for a,b in groups:y=section(a,b,y)
finish()
y=page('Métrage et essayages','Une estimation prudente, et non un plan de coupe optimisé.')
for a,b in [
 ('Calcul','Longueur d’achat = (longueur de placement + réserve) / (1 − taux de retrait), arrondie au multiple de 5 cm supérieur. Exemple fictif : 100 cm de placement, réserve 10 cm, retrait 5 % : 1,20 m.'),
 ('Sens du tissu','Le placement conserve les orientations et tourne à 45° les pièces au biais. Les enveloppes peuvent surestimer le métrage. Ne pas tourner arbitrairement une pièce pour la faire entrer dans la laize. Si le tissu est trop étroit, le calcul indique une laize insuffisante.'),
 ('Tissus distincts','Aumônière et escarcelle : extérieur et doublure sont comptés séparément ; les valeurs sont données dans cet ordre. Pour les autres modèles, le tissu principal et les bandes sont comptés ensemble ; les bandes en lin, doublures facultatives, galons, cordons, fermoirs et raccords de motif sont à préparer séparément.'),
 ('Avant de couper','Laver un coupon, mesurer le retrait en longueur et en largeur, puis saisir la laize utile après lavage et le retrait longitudinal constaté. Vérifier le sens du motif, la lisière et le placement de toutes les pièces. Reporter les repères sans les couper.'),
 ('Contrôle de la toile','Braies : flexion et maintien ; chausses : marche, pied en charge, biais ; surcots : tour de tête et bras ; manteaux : encolure et tombé ; coiffes : mobilité et absence de compression. Photographier découpe, raccords, essayage et vêtement terminé.')
]:y=section(a,b,y)
finish()
for k in range(0,4,2):
 y=page('Planches de tenues','Silhouettes originales schématiques : propositions d’atelier, non reconstitutions certifiées.')
 for o in data['outfits'][k:k+2]:
  y=text(o['title'],M,y,size=15,color=green,bold=True)
  img(o['image'],M,y-235,260,235)
  text(o['caption'],M+275,y-25,width=240,size=11)
  y-=254
 finish()
for card in data['cards']:
 y=page(card['title'],card['group']+'  |  Contours réduits, sans échelle de coupe.')
 y=text(card['description'],M,y,size=10)-12
 pieces=card['parts']; cols=3 if len(pieces)>2 else 2
 rows=(len(pieces)+cols-1)//cols
 cellw=(W-2*M)/cols; cellh=min(120,330/rows)
 for i,p in enumerate(pieces):
  x=M+(i%cols)*cellw;top=y-(i//cols)*cellh
  c.setFillColor(HexColor('#ffffff'));c.roundRect(x+3,top-cellh+4,cellw-6,cellh-7,5,fill=1,stroke=0)
  img(p['image'],x+6,top-cellh+30,cellw-12,cellh-35)
  text(p['name']+' × '+str(p['q']),x+7,top-cellh+28,width=cellw-14,size=8,bold=True)
  text(f"{p['w']:.1f} × {p['h']:.1f} cm".replace('.',','),x+7,top-cellh+14,width=cellw-14,size=8)
 y-=rows*cellh+14
 y=text('Référence L fictive (mesures de démonstration)',M,y,size=12,color=green,bold=True)-5
 y=text(' · '.join(f"{f['label']} : {card['base'][f['key']]}" for f in card['fields']),M,y,size=9)-13
 y=text('Métrage d’achat estimatif (une épaisseur)',M,y,size=12,color=green,bold=True)-8
 cw=(W-2*M)/4; rh=28
 for j,row in enumerate([['Taille / laize','110 cm','140 cm','150 cm']]+[[r['size']]+r['widths'] for r in card['metrics']]):
  for i,val in enumerate(row):
   x=M+i*cw
   c.setFillColor(HexColor(pale if j==0 else '#ffffff'));c.setStrokeColor(HexColor('#c8c9bc'));c.rect(x,y-rh,cw,rh,fill=1,stroke=1)
   text(val,x+6,y-6,width=cw-12,size=9,bold=(j==0 or i==0))
  y-=rh
 y=text('Retrait 5 %, réserve 10 cm par tissu. Extérieur + doublure si deux valeurs. Recalculer avec les mensurations réelles et la laize après lavage.',M,y-8,size=9)-6
 assert y>42,(card['slug'],y)
 finish()
c.save()
writer=PdfWriter();writer.append(temp,outline_item='V10 · gradation, tenues et planches');writer.append(v9,outline_item='V9 · archives, dispositions anciennes')
writer.add_metadata({'/Title':'De fil en aiguille — Collection XIIIe siècle V10','/Author':'De fil en aiguille'})
with open(dest,'wb') as f:writer.write(f)
r=PdfReader(dest);assert len(r.pages)==32+len(PdfReader(v9).pages)
print(len(r.pages),'pages',os.path.getsize(dest),'octets')
