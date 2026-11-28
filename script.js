let myButton = document.querySelector('.btn') ;
let buttonReset = document.querySelector ('.btn__reset') ;

myButton.addEventListener ( 'click' , () => {
   let costString = document.querySelector ('.cost').value ;
   let contributionString = document.querySelector ('.contribution').value ;
   let yearsString =  document.querySelector ('.years').value ;
   let percentString = document.querySelector ('.percent').value;

   if ( costString === "" || contributionString === "" || yearsString === "" || percentString === "") {
    document.querySelector('.result').textContent = "Введите значения "; return
   }

    let cost = Number (costString ) ;
    let contribution = Number (contributionString) ;
    let years = Number (yearsString);
    let percent = Number  (percentString);
   
   if ( cost === 0 || contribution === 0 || years === 0 || percent === 0 ) {
    document.querySelector('.result').textContent = "Введите значения "; return;
   }
   
    
    let credit = cost - contribution ;
    let monthPersent = percent / 100 / 12 ;
    let monthCredit =  years*12;

     let result = Math.floor (credit*monthPersent*Math.pow(1+monthPersent,monthCredit)/(Math.pow(1+monthPersent,monthCredit) - 1 ));
    
    document.querySelector('.result').textContent = `Ваш платеж ${result}`;
});

buttonReset.addEventListener ( 'click' , () =>
{
   let costString = document.querySelector ('.cost').value = '';
   let contributionString = document.querySelector ('.contribution').value = '' ;
   let yearsString =  document.querySelector ('.years').value = ''  ;
   let percentString = document.querySelector ('.percent').value = '' ;  
   let result = document.querySelector('.result').textContent = '';
}
)