let answer = '';
let tempFill = 0;
let line = 0;
let UserIn = '';
let words = '';

for (let i=0;i<6;i++) {
    for (let a=0;a<5;a++){
        let posX = (a+1)*70;
        let posY = (i+1)*70+40;
        let div = $('<div>',{
            id: 'letter' + a + '-' + i,
            'color': 'empty',
            css: {
                position: 'absolute',
                left: posX + 'px',
                top: posY + 'px'
            }
        });
        div.appendTo('#gameBox');
    }
}


fetch('word.txt')
  .then(response => response.text())
  .then(text => {
    words = text.split(/\r?\n/).filter(Boolean);
    answer = words[Math.floor(Math.random()*words.length)];
  });
 
window.addEventListener('keydown',function(e){
    if (tempFill <= 4 && e.key >= "a" && e.key <= "z") {
        UserIn += e.key;
        $('#letter' + tempFill+'-'+ line).text(e.key);
        tempFill += 1;
    } else if (e.key === 'Enter' && tempFill > 4) {
        if (words.includes(UserIn)) {
        let greenCount = 0;
        for (let i = 0;i<5;i++){
            if (answer.includes(UserIn[i])) {
                if (answer[i] == UserIn[i]) {
                    greenCount += 1;
                    $('#letter' + i + '-' + line).attr('color', 'green');
                } else {
                    $('#letter' + i + '-' + line).attr('color', 'yellow');
                }
            } else {
                $('#letter' + i + '-' + line).attr('color', 'gray');
            }
        }
        if (greenCount == 5) this.document.body.innerHTML = '<h3>You WIN!</h3>';
        if (line == 5 && !(greenCount == 5)) this.document.body.innerHTML = '<h3>You LOSE</h3>'
        line += 1;
        tempFill = 0;
        UserIn = '';
    }
    } else if (e.key === 'Backspace' && tempFill != 0) {
        UserIn = UserIn.slice(0, -1);
        $('#letter' + (tempFill-1) +'-'+ line).text('');
        tempFill -= 1;
    }
})


