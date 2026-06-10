const form = document.querySelector('form');
const countryField = form.querySelector('#country');
const passwordField = form.querySelector('#password');
const confPasswordField = form.querySelector('#confirm-pass');

const cubaRegEx = [new RegExp('[Cc]uba'), new RegExp('CUB-[0-9]{5}')];
const franceRegEx = [new RegExp('[Ff]rance'), new RegExp('FRN-[0-9]{7}')];
const japanRegEx = [new RegExp('[Jj]apan'), new RegExp('JPN-[0-9]{9}')];

form.addEventListener('input', (e)=>{
    const target = e.target;
    if (target.name ==='email'){
        console.log('email checked');
        console.log(target.validity.patternMismatch);
        if (target.value.trim().length === 0){
            target.setCustomValidity('Email field cannot be empty');
            target.reportValidity();
        }else if (target.validity.patternMismatch){
            target.setCustomValidity('Email must have any number of lowercase letters from a to z and/or numbers, but no special character and should end with "@gmail.com"');
            target.reportValidity();
        }else{
            target.validity = true;
            target.setCustomValidity('');
            target.reportValidity();
        }
    }else if (target.name === 'country'){
        console.log('country checked');
        if (target.value.trim().length === 0){
            target.setCustomValidity('Country field cannot be empty');
            target.reportValidity();
        }else if (target.validity.patternMismatch){
            target.setCustomValidity('Supported countries are France, Cuba and Japan only');
            target.reportValidity();
        }else{
            target.setCustomValidity('');
            target.reportValidity();
        }
    }else if (target.name === 'postal'){
        console.log('postal code checked');
        if (cubaRegEx[0].test(countryField.value)){
            if (cubaRegEx[1].test(target.value)){
                target.setCustomValidity('');
                target.reportValidity();
            }else{
                target.setCustomValidity('Postal code should start with "CUB-" and contain 5 digits after');
                target.reportValidity();
            }
        }else if (franceRegEx[0].test(countryField.value)){
            if (franceRegEx[1].test(target.value)){
                target.setCustomValidity('');
                target.reportValidity();
            }else{
                target.setCustomValidity('Postal code should start with "FRN-" and contain 7 digits after');
                target.reportValidity();
            }
        }else if (japanRegEx[0].test(countryField.value)){
            if (japanRegEx[1].test(target.value)){
                target.setCustomValidity('');
                target.reportValidity();
            }else{
                target.setCustomValidity('Postal code should start with "JPN-" and contain 9 digits after');
            }
        }else{
            target.setCustomValidity('Enter a valid country in the Country field');
            target.reportValidity();
        }
    }else if (target.name === 'password'){
        console.log('password checked');
        if (target.validity.patternMismatch){
            target.setCustomValidity('Password must be from 8 to 15 characters long and must contain at least one uppercasa, lowercase, special characters and numbers');
            target.reportValidity();
        }else{
            target.setCustomValidity('');
            target.reportValidity();
        }
    }else if (target.name === 'confirm-pass'){
        console.log('confirm password checked');
        if (!(confPasswordField.value === passwordField.value)){
            target.setCustomValidity('Make sure both password are the same');
            target.reportValidity();
        }else{
            target.setCustomValidity('');
            target.reportValidity();
        }
    }
});

form.addEventListener('submit', (e)=>{
    e.preventDefault();
    console.log('Submit attempt');
    if (form.checkValidity()){
        console.log('Well done!');
        form.submit();
    }else{
        form.reportValidity();
    }
})