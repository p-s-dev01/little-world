const Startbutton=document. getElementById("Startbutton");
	

const ÜbergangStart=document. getElementById("ÜbergangStart");

const oben=document.
getElementById("oben");

const unten=document.
getElementById("unten");

const Raum1=document.
getElementById("Raum1");

const Bett=document. 
getElementById("Bett");

const Textbox=document. 
getElementById("Textbox");

const Nachttisch=document. 
getElementById("Nachttisch")

const SchubladeNachttisch=document. 
getElementById("SchubladeNachttisch")

const NTInhalt=document. 
getElementById("NTInhalt")

const buttonNTzu=document. 
getElementById("buttonNTzu")

const QuittungNT=document. 
getElementById("QuittungNT")

const AnhaengerNT=document. 
getElementById("AnhaengerNT")

const BriefNT=document. 
getElementById("BriefNT")

const BoxNT=document. 
getElementById("BoxNT")

const BriefNTFenster=document.  
getElementById("BriefNTFenster")

const QuittungNTFenster=document.  
getElementById("QuittungNTFenster")

const AnhaengerNTFenster=document.  
getElementById("AnhaengerNTFenster")

const BoxNTInhalt=document.  
getElementById("BoxNTInhalt")

const Lakritz_Figur=document.  
getElementById("Lakritz_Figur")
let LakritzGesammelt=false;

const NTSchluessel=document.  
getElementById("NTSchluessel")
let NTSchluesselGesammelt=false;

const LagerFenster=document.  
getElementById("LagerFenster")

const LagerButtonzu=document.
getElementById("LagerButtonzu")

const LagerButtonauf=document.
getElementById("LagerButtonauf")

const LagerInhalt=document.
getElementById("LagerInhalt")

const Kleiderschrank=document.
getElementById("Kleiderschrank")

const KSchFenster=document.
getElementById("KSchFenster")

const Schreibtisch=document.
getElementById("Schreibtisch")

const SchTSchublade=document.
getElementById("SchTSchublade")

const SchTSchFenster=document.
getElementById("SchTSchFenster")

const SchTFenster=document.
getElementById("SchTFenster")

const Pinnwand=document.
getElementById("Pinnwand")

const PWFenster=document.
getElementById("PWFenster")

const SchTStuhl=document.
getElementById("SchTStuhl")

const Teppich=document.
getElementById("Teppich")

const TeppichFenster=document. 
getElementById("TeppichFenster")

const PflanzeSchlafzimmer=document. 
getElementById("PflanzeSchlafzimmer")

const NTSchlaufe=document. 
getElementById("NTSchlaufe")

const NTDoppelterBoden=document. 
getElementById("NTDoppelterBoden")

const NTZahl1=document. 
getElementById("NTZahl1")

const NTZahl2=document. 
getElementById("NTZahl2")

const NTZahl3=document. 
getElementById("NTZahl3")

const NTZahl4=document. 
getElementById("NTZahl4")

const NTGeheimfachOffen=document. 
getElementById("NTGeheimfachOffen")

const NotizbuchSchT=document. 
getElementById("NotizbuchSchT")

const NotizbuchSchToffen=document. 
getElementById("NotizbuchSchToffen")

const StiftSchT=document. 
getElementById("StiftSchT")

const StiftSchToffen=document. 
getElementById("StiftSchToffen")
let StiftSchToffenGesammelt=false;

const ZeitungSchT=document. 
getElementById("ZeitungSchT")

const ZeitungSchToffen=document.
getElementById("ZeitungSchToffen")

const SchTVase=document. 
getElementById("SchTVase")

const WeißeRose=document.  
getElementById("WeißeRose")
let WeißeRoseGesammelt=false;

const FlyerPW=document. 
getElementById("FlyerPW")

const FlyerPWoffen=document. 
getElementById("FlyerPWoffen")

const WINotizen=document. 
getElementById("WINotizen")

const WINotizenoffen=document. 
getElementById("WINotizenoffen")	

const Schmetterkevin=document. 
getElementById("Schmetterkevin")

const Schmetterkevinoffen=document. 
getElementById("Schmetterkevinoffen")

const Einkaufsliste=document. 
getElementById("Einkaufsliste")

const Einkaufslisteoffen=document. 
getElementById("Einkaufslisteoffen")

const Trainingsplan=document. 
getElementById("Trainingsplan")

const Trainingsplanoffen=document. 
getElementById("Trainingsplanoffen")

const Startbrief=document. 
getElementById("Startbrief")

const GegenstandsDateien = {
  Lakritz_Figur: "Lakritz_Figur.svg",
  NTSchluessel: "NTSchluessel.svg",
  StiftSchToffen: "Stift_Schreibtisch.png",
  WeißeRose: "WeißeRose.png",
  Schmetterkevinoffen: "Stofftier_Schmetterling.png"
};

let NTSchubInt= 0;

let NTZiffer1= 0;
let NTZiffer2= 0;
let NTZiffer3= 0;
let NTZiffer4= 0;

	Startbutton. addEventListener("click", function(){
ÜbergangStart.style.display="block";
oben.style.height="50%"; unten.style.height="50%";

setTimeout(function() { 
	Raum1.style.display="block";
	ÜbergangStart.style.display="none";
	if (localStorage.getItem("StartbriefAngezeigt") !== "true") {
		Startbrief.style.display="block";
		localStorage.setItem("StartbriefAngezeigt", "true");
	}
}, 2000);
});



Bett. addEventListener("click", function(){ 
	ZeigeText("Das Bett strahlt eine so bekannte Wärme aus, trotzdem ist es so unheimlich fremd.");
});

Nachttisch. addEventListener("click", function(){ 
	ZeigeText("Ein alter Nachttisch. Das Holz fühlt sich ungewöhnlich kalt an. Irgendetwas daran kommt dir bekannt vor.");
});

SchubladeNachttisch. addEventListener("click", function(event){ event.stopPropagation();
	ZeigeText("Die Schublade lässt sich mit einem leisen Knarren öffnen. Darin liegen einige alte Quittungen, ein gefaltetes Stück Papier, ein Schlüsselanhänger und ein paar andere Kleinigkeiten. Nichts davon scheint besonders ungewöhnlich."); NTInhalt.style.display="block";
});

NTInhalt.addEventListener("click", function() {
	NTSchubInt++; if (NTSchubInt>=10) {
		NTInhalt.style.backgroundImage= 'url("assets/FesteGegenstaende/NTSchublade2.svg")';
		NTSchlaufe.style.display = "block";
		
	}
});

NTSchlaufe. addEventListener("click", function(event){ event.stopPropagation(); 
	NTDoppelterBoden.style.display="block";
});

Textbox.addEventListener("click", function() {
	Textbox.style.display="none";
	
});

buttonNTzu. addEventListener("click", function(event){
	event.stopPropagation();
NTInhalt.style.display="none";
Textbox.style.display="none";
});

QuittungNT. addEventListener("click", function(event){ event.stopPropagation();ZeigeText("Eine alte, leicht vergilbte Quittung. Die Schrift ist größtenteils verblasst. Offenbar wurde hier vor langer Zeit etwas gekauft.");QuittungNTFenster.style.display="block";
});

AnhaengerNT. addEventListener("click", function(event){ event.stopPropagation();ZeigeText("Ein kleiner Anhänger, darauf ist ein Bild, es kommt mir seltsam bekannt vor... wer ist das neben mir?"); AnhaengerNTFenster.style.display="block";
});

BriefNT. addEventListener("click", function(event){ event.stopPropagation();ZeigeText("Zwischen den alten Gegenständen liegt ein sorgfältig gefalteter Brief. Das Papier ist an den Kanten leicht vergilbt. Du erkennst eine vertraute Handschrift."); BriefNTFenster.style.display="block";
});

BoxNT. addEventListener("click", function(event){ event.stopPropagation();ZeigeText("Diese Box ist ganz schön verstaubt, merkwürdig, was da wohl drin ist...");BoxNTInhalt.style.display="block";
});

BriefNTFenster.addEventListener("click", function(event) {
	event.stopPropagation();
	BriefNTFenster.style.display="none";
	
});

QuittungNTFenster.addEventListener("click", function(event) { 
	event.stopPropagation();
	QuittungNTFenster.style.display="none";
	
});

AnhaengerNTFenster.addEventListener("click", function(event) {
	event.stopPropagation();
	AnhaengerNTFenster.style.display="none";
	
});

BoxNTInhalt.addEventListener("click", function(event) {
	event.stopPropagation();
	BoxNTInhalt.style.display="none";
	
});

Kleiderschrank. addEventListener("click", function(){ 
	ZeigeText("Das ist ein ungewöhnlich leerer Kleiderschrank. Wem die Sachen wohl gehören?"); KSchFenster.style.display="block";
});

SchTSchublade. addEventListener("click", function(event){ event.stopPropagation();
	ZeigeText("Die Schulade wurde wohl länger nicht mehr geöffnet, sie ist etwas schwergängig."); SchTSchFenster.style.display="block";
});

Schreibtisch. addEventListener("click", function(){ 
	ZeigeText("Auf dem Schreibtisch befindet sich eine Vase mit vertrockneten weißen Rosen, in dir staut sich ein Gefühl von seltsamer Vertrautheit auf"); SchTFenster.style.display="block";
});

Pinnwand. addEventListener("click", function(){ 
	ZeigeText("Manche Dinge hier kommen dir sehr bekannt vor, die Pinnwand gehört nicht dazu. Du bist dir nicht sicher, was dich mehr verunsichert... "); PWFenster.style.display="block";
});

Teppich. addEventListener("click", function(){ 
	ZeigeText("Obwohl es so scheint als wäre hier vor kurzem jemand gewesen, lassen dich manche Orte hinterfragen, ob der Schein vielleicht trügt."); TeppichFenster.style.display="block";
});

KSchFenster.addEventListener("click", function(event) {
    event.stopPropagation();
    KSchFenster.style.display = "none";
});
Schmetterkevin.addEventListener("click", function(event){ event.stopPropagation(); 
	Schmetterkevinoffen.style.display="block"; 
});
Schmetterkevinoffen.addEventListener("click", function(event){ event.stopPropagation();PackeEin("Schmetterkevinoffen"); 
	console.log(Lager.includes("Schmetterkevinoffen")); 
	Schmetterkevinoffen.style.display="none";  Schmetterkevin.style.display="none";
	KSchFenster.style.backgroundImage= 'url("assets/FesteGegenstaende/Kleiderschrank_Ansicht_ohne_Schmetterkevin.png")';
});

SchTSchFenster.addEventListener("click", function(event) {
    event.stopPropagation();
    SchTSchFenster.style.display = "none";
});

SchTFenster.addEventListener("click", function(event) {
    event.stopPropagation();
    SchTFenster.style.display = "none";
});

PWFenster.addEventListener("click", function(event) {
    event.stopPropagation();
    PWFenster.style.display = "none";
});

TeppichFenster.addEventListener("click", function(event) {
    event.stopPropagation();
    TeppichFenster.style.display = "none";
});


function ZeigeText(Text) {
	Textbox.style.display="block"; Textbox.textContent=Text;
	
}

Lakritz_Figur.addEventListener("click", function(event){ event.stopPropagation();PackeEin("Lakritz_Figur"); console.log(Lager.includes("Lakritz_Figur")); 
	Lakritz_Figur.style.display="none"; 
	
});

LagerFenster.addEventListener("click", function(event) {
    event.stopPropagation();
});

LagerButtonauf. addEventListener("click", function(event){
	event.stopPropagation();
LagerFenster.style.display="block";
Textbox.style.display="none";
});

LagerButtonzu. addEventListener("click", function(event){event.stopPropagation();
LagerFenster.style.display="none";
Textbox.style.display="none"; 
});

NTSchluessel.addEventListener("click", function(event){ event.stopPropagation();PackeEin("NTSchluessel"); console.log(Lager.includes("NTSchluessel")); 
	ZeigeText ("Ein Schlüssel. Aber wozu? Hier gibt es nichts, das er öffnen könnte. Ich stecke ihn ein. Irgendwo muss es doch ein passendes Schloss geben.");NTSchluessel.style.display="none"; 
});

function Gesammelt(Gegenstand) {const Sammlung=document.createElement("img");
Sammlung.src="assets/Gegenstaende/"+ GegenstandsDateien [Gegenstand]; LagerInhalt.appendChild(Sammlung);}

function PackeEin(Gegenstand)  {
	if (!Lager.includes(Gegenstand)){ 
	Lager.push(Gegenstand);localStorage.setItem("Items", JSON.stringify(Lager));  
	Gesammelt(Gegenstand);
	// console.log(localStorage.getItem("Items"));
		
}}

let Lager = JSON.parse(localStorage.getItem("Items")||  "[]",);
Lager.forEach(Gegenstand => {Gesammelt (Gegenstand)});
if (Lager.includes("Lakritz_Figur")) {Lakritz_Figur.style.display="none";};
if (Lager.includes("NTSchluessel")) {NTSchluessel.style.display="none"};
if (Lager.includes("StiftSchToffen")) {StiftSchToffen.style.display="none";
	SchTSchFenster.style.backgroundImage= 'url("assets/FesteGegenstaende/Schreibtisch_Schublade_ohne_Stift.png")';
	StiftSchT.style.display="none";}
if (Lager.includes("WeißeRose")) {WeißeRose.style.display="none"};
if (Lager.includes("Schmetterkevinoffen")) {Schmetterkevinoffen.style.display="none";
	KSchFenster.style.backgroundImage= 'url("assets/FesteGegenstaende/Kleiderschrank_Ansicht_ohne_Stofftier.png")';
	Schmetterkevin.style.display="none";}
 

NTDoppelterBoden.addEventListener("click", function() {
NTDoppelterBoden.style.display="none"});
//zwischen clicks text einblenden, die darauf hinweisen, dass bei der schublade was passiert//

function NTZahlerhoehen (Zahlenfeld,Ziffer) { 
	Ziffer++;if (Ziffer > 9) 
	{ Ziffer = 0;

} Zahlenfeld.textContent = Ziffer; 
return Ziffer   
}

function NTCodePruefen() {
	if (NTZiffer1 === 8 && NTZiffer2 === 9 && NTZiffer3 === 4 && NTZiffer4 === 6 ) {
		NTGeheimfachOffen.style.display = "block";
     // console.log("Code richtig");
}
	 
}

NTZahl1.addEventListener("click", function(event) {
	event.stopPropagation();
	NTZiffer1 = NTZahlerhoehen(NTZahl1, NTZiffer1);
	NTCodePruefen ();
		
});

NTZahl2.addEventListener("click", function(event) {
	event.stopPropagation();
	NTZiffer2 = NTZahlerhoehen(NTZahl2, NTZiffer2);
	NTCodePruefen ();
});

NTZahl3.addEventListener("click", function(event) {
	event.stopPropagation();
	NTZiffer3 = NTZahlerhoehen(NTZahl3, NTZiffer3);
	NTCodePruefen ();
});

NTZahl4.addEventListener("click", function(event) {
	event.stopPropagation();
	NTZiffer4 = NTZahlerhoehen(NTZahl4, NTZiffer4);
	NTCodePruefen ();
});

NTGeheimfachOffen.addEventListener("click", function() {
	NTGeheimfachOffen.style.display="none";
});

NotizbuchSchT. addEventListener("click", function(event){ event.stopPropagation();
	ZeigeText("Ein Notizbuch... darin steht eine Mathematische Formel, jetzt weiß ich was ich gegen Langeweile tun kann");
	NotizbuchSchToffen.style.display="block";
});

NotizbuchSchToffen.addEventListener("click", function(event) {
	event.stopPropagation();
	NotizbuchSchToffen.style.display="none";
});

StiftSchT. addEventListener("click", function(event){ event.stopPropagation();
	ZeigeText("Wissenschaftler... Der Stift ist ja wie für mich gemacht, ich kann damit bestimmt etwas anfangen");
	StiftSchToffen.style.display="block";
});

StiftSchToffen.addEventListener("click", function(event){ event.stopPropagation();PackeEin("StiftSchToffen"); 
	console.log(Lager.includes("StiftSchToffen")); 
	StiftSchToffen.style.display="none";  StiftSchT.style.display="none";
	SchTSchFenster.style.backgroundImage= 'url("assets/FesteGegenstaende/Schreibtisch_Schublade_ohne_Stift.png")';
});

ZeitungSchT.addEventListener("click", function(event){ event.stopPropagation();
	ZeigeText("Dieser Zeitungsartikel klingt etwas seltsam, fast als wäre er erfunden. Er scheint aber echt zu sein.");
	ZeitungSchToffen.style.display="block";
});

ZeitungSchToffen.addEventListener("click", function(event){ event.stopPropagation();
	ZeitungSchToffen.style.display="none";
});

SchTVase.addEventListener("click", function(event){ event.stopPropagation();
	WeißeRose.style.display="block"; ZeigeText("Weiße Rosen sind meine Lieblingsblumen, es stört bestimmt niemanden, wenn ich eine mitnehme.");
});

WeißeRose.addEventListener("click", function(event){ event.stopPropagation();PackeEin("WeißeRose"); console.log(Lager.includes("WeißeRose")); 
	WeißeRose.style.display="none"; SchTVase.style.display="none";
	
});

FlyerPW. addEventListener("click", function(event){ event.stopPropagation();
	ZeigeText("Der Flyer bewirbt eine Ausstellung, die in der Nähe stattfindet. Ich sollte mir das unbedingt ansehen... vorausgesetzt ich komme hier auch irgendwann raus");
	FlyerPWoffen.style.display="block";
});

FlyerPWoffen.addEventListener("click", function(event){ event.stopPropagation();
	FlyerPWoffen.style.display="none";
});

WINotizen. addEventListener("click", function(event){ event.stopPropagation();
	ZeigeText("Binärcode zu lernen hat mich so viel Zeit gekostet... Wer hat diese Notizen gemacht? Die Handschrift kommt mir bekannt vor.");
	WINotizenoffen.style.display="block";
});

WINotizenoffen.addEventListener("click", function(event){ event.stopPropagation();
	WINotizenoffen.style.display="none";
});

Einkaufsliste. addEventListener("click", function(event){ event.stopPropagation();
	ZeigeText("Eine Einkaufsliste... lebt hier noch jemand?");
	Einkaufslisteoffen.style.display="block";
});

Einkaufslisteoffen.addEventListener("click", function(event){ event.stopPropagation();
	Einkaufslisteoffen.style.display="none";
});

Trainingsplan. addEventListener("click", function(event){ event.stopPropagation();
	ZeigeText("Einen Trainingsplan im Kleiderschrank, neben diesen Klamotten, hab ich nicht erwartet.");
	Trainingsplanoffen.style.display="block";
});

Trainingsplanoffen.addEventListener("click", function(event){ event.stopPropagation();
	Trainingsplanoffen.style.display="none";
});

Startbrief.addEventListener("click", function(event){ event.stopPropagation();
	Startbrief.style.display="none";
});
