let bevanda;

do{
bevanda=Number(prompt( 'seleziona bevanda: \n 1-acqua \n 2-coca cola \n 3-birra' ));

switch (bevanda){
    case 1:

    console.log(`è stata selezionata l'acqua`);
    break;

    case 2:
    console.log(`è stata selezionata coca cola`);
    break;

    case 3:
    console.log(`è stata selezionata birra`);
break;

    
}
}while(bevanda<1|| bevanda>3) 
  
    

