let browser = 'edges';

if(browser === 'chrome'){
    console.log('launch chrome');
}else if (browser === 'edge'){
console.log('launch edge');
}else if (browser === 'firefox'){
console.log('launch firefox');
}else if (browser === 'safari'){
console.log('launch safari');
}else{
    console.log('please pass the right browser: ' + browser);
}

console.log('-----------------------');

let browserName = 'Opera';
switch(browserName.trim().toLowerCase()){
case 'edge':
    console.log('launch edge');
    break;
case 'chrome':
    console.log('launch chrome');
    break;
case 'firefox':
    console.log('launch firefox');
    break;
case 'safari':
    console.log('launch safari');
    break;
default :
console.log('Please pass the right browse : ' + browserName);
break;
case 'opera':
    console.log('launch opera');
    break;
}

console.log('enter url');