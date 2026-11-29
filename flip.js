
document.querySelectorAll('.flip-card').forEach(function(card) {
    card.addEventListener('click', function() {
        this.classList.toggle('flipped');
    });
});

// ذخیره جمله 
function saveSentence(id) {
    var text = document.getElementById('sentence' + id).value;
    if (text === '') {
        alert('please write a sentence!');
        return;
    }
    //  نام صفحه
    var page = window.location.pathname.split('/').pop().replace('.html', '');
    var key = page + '_sentence_' + id;
    localStorage.setItem(key, text);
   document.getElementById('saved' + id).innerHTML = '📝 ' + text;
    alert('Your sentence has been saved.');
    
}




//  نمایش جمله‌های ذخیره شده 
document.addEventListener('DOMContentLoaded', function() {
    var page = window.location.pathname.split('/').pop().replace('.html', '');
    for (var i = 1; i <= 4; i++) {
        var key = page + '_sentence_' + i;
        var saved = localStorage.getItem(key);
        if (saved) {
            document.getElementById('saved' + i).innerHTML = '📝 ' + saved;
            document.getElementById('sentence' + i).value = saved;
        }
    }
});