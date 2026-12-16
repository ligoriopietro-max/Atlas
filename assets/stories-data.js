/* Atlas: original illustrative narrative templates. Not clinical protocols. */
window.AtlasStoryData = (() => {
const symbols={
 'walk_,_to.svg':'Passeggiata','road.svg':'Strada','car.svg':'Automobile','hold_hands_,_to.svg':'Tenere la mano','play_area.svg':'Area giochi','zebra_crossing.svg':'Attraversamento','traffic_lights.svg':'Semaforo','wait_,_to.svg':'Aspettare','help_,_to.svg':'Chiedere aiuto','family.svg':'Famiglia','wash_hands_,_to.svg':'Lavare le mani','toothbrush.svg':'Spazzolino','brush_teeth_,_to.svg':'Lavare i denti','haircut.svg':'Tagliare i capelli','dentist_1a.svg':'Dentista','doctor_1a.svg':'Medico','school.svg':'Scuola','calendar.svg':'Calendario','change_,_to.svg':'Cambiamento','talk_1_,_to.svg':'Comunicare','headphones.svg':'Cuffie','quiet.svg':'Tranquillità','break_time_1.svg':'Pausa','shop.svg':'Negozio','bus.svg':'Autobus','train.svg':'Treno','work_,_to.svg':'Lavoro','office_block.svg':'Ufficio','play_,_to.svg':'Gioco','coat.svg':'Giacca'
};
const make=(id,title,category,age,goal,rows)=>({id,title,category,age,goal,pages:rows.map(([image,text])=>({image,text,photo:''}))});
return {symbols,templates:[
make('S01','Passeggiare in sicurezza','Sicurezza','Infanzia','Comprendere perché stare vicino all’adulto in strada',[
['walk_,_to.svg','A volte mi piace passeggiare con un adulto di fiducia.'],
['road.svg','Vicino alla strada possono passare automobili e altri veicoli.'],
['hold_hands_,_to.svg','Quando siamo vicino al traffico, l’adulto mi aiuta a restare al sicuro, anche tenendomi per mano.'],
['help_,_to.svg','Se tenere la mano mi dà fastidio, posso comunicarlo. L’adulto cerca un modo sicuro per aiutarmi.'],
['play_area.svg','In un luogo protetto, l’adulto può indicarmi quando c’è spazio per camminare con più libertà.']]),
make('S02','Attraversare con un adulto','Sicurezza','Infanzia','Comprendere l’attraversamento accompagnato',[
['road.svg','A volte dobbiamo passare dall’altra parte della strada.'],
['zebra_crossing.svg','Ci sono punti pensati per attraversare. L’adulto sceglie un punto sicuro.'],
['wait_,_to.svg','Ci fermiamo prima della strada. L’adulto controlla il traffico.'],
['hold_hands_,_to.svg','Attraversiamo insieme solo quando l’adulto verifica che sia sicuro.']]),
make('S03','Lavare i denti','Igiene','Infanzia','Anticipare il momento dell’igiene',[
['toothbrush.svg','Lo spazzolino serve a pulire i denti.'],
['brush_teeth_,_to.svg','Lavarsi i denti può avere sapori e sensazioni diverse.'],
['talk_1_,_to.svg','Posso comunicare se una sensazione mi dà fastidio.'],
['help_,_to.svg','Un adulto può aiutarmi a trovare un modo adatto a me.']]),
make('S04','Dal parrucchiere','Igiene','Tutte le età','Anticipare il taglio dei capelli',[
['haircut.svg','Dal parrucchiere si possono tagliare o sistemare i capelli.'],
['wait_,_to.svg','Potrebbe esserci un momento di attesa.'],
['talk_1_,_to.svg','Posso chiedere che mi venga spiegato cosa succede.'],
['break_time_1.svg','Se ho bisogno di una pausa, posso comunicarlo.']]),
make('S05','Una visita dal dentista','Salute','Tutte le età','Comprendere una visita e comunicare il comfort',[
['dentist_1a.svg','Il dentista controlla la salute della bocca e dei denti.'],
['wait_,_to.svg','Prima della visita può esserci un momento di attesa.'],
['talk_1_,_to.svg','Posso chiedere spiegazioni e concordare un segnale per fermarci.'],
['help_,_to.svg','Chi mi accompagna e il dentista possono aiutarmi a sentirmi ascoltato.']]),
make('S06','Una visita dal medico','Salute','Tutte le età','Prepararsi e chiedere informazioni',[
['doctor_1a.svg','Il medico mi incontra per parlare della mia salute.'],
['wait_,_to.svg','Potremmo aspettare prima di entrare.'],
['talk_1_,_to.svg','Posso comunicare come mi sento, con parole o altri supporti.'],
['help_,_to.svg','Posso chiedere che mi venga spiegato cosa succederà.']]),
make('S07','Una giornata diversa a scuola','Scuola','Infanzia','Prepararsi ai cambiamenti',[
['school.svg','A scuola ci sono attività che conosco.'],
['change_,_to.svg','A volte il programma cambia e può essere difficile saperlo in anticipo.'],
['calendar.svg','Un adulto può mostrarmi il nuovo programma.'],
['help_,_to.svg','Posso fare una domanda o chiedere un momento tranquillo.']]),
make('S08','Quando ho bisogno di una pausa','Benessere','Adolescenti e adulti','Comunicare le proprie esigenze',[
['talk_1_,_to.svg','A volte un ambiente o un’attività diventano faticosi per me.'],
['headphones.svg','Rumori, luci e persone possono richiedere molta energia.'],
['break_time_1.svg','Una pausa può aiutarmi a recuperare. Posso comunicare che ne ho bisogno.'],
['quiet.svg','Posso scegliere, quando possibile, un luogo dove mi sento più a mio agio.']]),
make('S09','Fare la spesa','Quotidianità','Tutte le età','Comprendere l’ambiente del negozio',[
['shop.svg','In negozio si cercano gli oggetti o gli alimenti che servono.'],
['wait_,_to.svg','Alla cassa può esserci una fila e il tempo di attesa può cambiare.'],
['talk_1_,_to.svg','Posso chiedere aiuto se non trovo un prodotto.'],
['break_time_1.svg','Se mi serve una pausa posso parlarne con chi è con me.']]),
make('S10','Viaggiare in autobus','Autonomia','Adolescenti e adulti','Orientarsi negli spostamenti',[
['bus.svg','L’autobus collega diversi luoghi.'],
['calendar.svg','Posso controllare in anticipo orario e fermata, anche con una persona di fiducia.'],
['wait_,_to.svg','A volte il bus arriva in ritardo.'],
['help_,_to.svg','Se cambia qualcosa, posso chiedere informazioni o usare un piano alternativo.']]),
make('S11','Un primo giorno di lavoro','Autonomia','Adolescenti e adulti','Anticipare una nuova esperienza lavorativa',[
['office_block.svg','Un nuovo luogo di lavoro può essere diverso da quelli che conosco.'],
['work_,_to.svg','Le attività, i turni e le persone possono richiedere tempo per diventare familiari.'],
['talk_1_,_to.svg','Posso chiedere istruzioni chiare e concordare supporti utili.'],
['break_time_1.svg','Posso informarmi su pause e spazi disponibili.']]),
make('S12','Giocare insieme','Socialità','Infanzia','Partecipare a un gioco rispettando le preferenze',[
['play_,_to.svg','Le persone possono divertirsi con giochi diversi.'],
['talk_1_,_to.svg','Posso proporre un gioco o osservare quello che fanno gli altri.'],
['wait_,_to.svg','In alcuni giochi si alternano i turni. Posso chiedere come funziona.'],
['break_time_1.svg','Posso scegliere anche di giocare da solo o fare una pausa.']])
]};
})();
