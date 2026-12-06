//rest parameter or 3 dot parameter

function countryDropDown(country){
console.log('select country :' , country);
}
countryDropDown('India');
countryDropDown('India','Paris')

function dropdownWith3Dots(...country){
    console.log('select multiple country :' , country)
    console.log(country.length);
    for(let e of country){
        console.log(e);
    }
}

dropdownWith3Dots('India','London', 'Canada');
