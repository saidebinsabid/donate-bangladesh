handleToggle('transaction-history', 'none');
activeButton('donation-btn');

document.getElementById('history-btn').addEventListener('click', function (){
    activeButton('history-btn');
    handleToggle('transaction-history', 'block');
    handleToggle('donation-section', 'none');
    noActiveButton('donation-btn');
})

document.getElementById('donation-btn').addEventListener('click', function (){
    activeButton('donation-btn');
    handleToggle('donation-section', 'block');
    handleToggle('transaction-history', 'none');
    noActiveButton('history-btn');
})
