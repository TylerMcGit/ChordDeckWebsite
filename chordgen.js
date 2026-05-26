
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class Queue {
    constructor(value) {
        let newNode = new Node(value);
        this.first = newNode;
        this.last = newNode;
        this.length = 1;
    }

    enqueue(value) {
        let newNode = new Node(value);
        if (this.first == null) {
            this.first = newNode;
            this.last = newNode;
        }
        else {
            this.last.next = newNode;
            this.last = newNode;
        }
        this.length += 1;
    }

    printQueue() {
        let temp = this.first;
        while (temp != null) {
            console.log(temp.value);
            temp = temp.next;
        }
    }

    dequeue() {
        if (this.first == null) {
            return null;
        }
        let temp = this.first;
        if (this.length == 1){
            this.first = null;
            this.last = null;
        }
        else {
            this.first = this.first.next;
            temp.next = null;
        }
        this.length -= 1;
        return temp;
        
    }

    displayNode() {
        document.getElementById("queue1").innerHTML = this.first.value;
        document.getElementById("queue2").innerHTML = this.first.next.value;
        document.getElementById("queue3").innerHTML = this.last.value;
    }
}

const chordBank = [
  // Major
  "C", "D<sup>b</sup>", "D", "E<sup>b</sup>", "E", "F", "G<sup>b</sup>", "G", "A<sup>b</sup>", "A", "B<sup>b</sup>", "B",

  // Minor
  "Cm", "D<sup>b</sup>m", "Dm", "E<sup>b</sup>m", "Em", "Fm", "G<sup>b</sup>m", "Gm", "A<sup>b</sup>m", "Am", "B<sup>b</sup>m", "Bm",

  // Diminished
  "Cdim", "D<sup>b</sup>dim", "Ddim", "E<sup>b</sup>dim", "Edim", "Fdim", "G<sup>b</sup>dim",
  "Gdim", "A<sup>b</sup>dim", "Adim", "B<sup>b</sup>dim", "Bdim",

  // Augmented
  "Caug", "D<sup>b</sup>aug", "Daug", "E<sup>b</sup>aug", "Eaug", "Faug", "G<sup>b</sup>aug",
  "Gaug", "A<sup>b</sup>aug", "Aaug", "B<sup>b</sup>aug", "Baug"
];


function random() {
    var r = Math.floor(Math.random() * chordBank.length);
    return r;
}

let myQueue
let cardId
let metronomeId
let ms = 1000; //this is 60bpm

function saveValue() { //make so if tempo is empty you cant press the button
    let tempo = 120; 
    tempo = parseInt(document.getElementById("tempoid").value);
    ms = (60 / tempo) * 1000;
    console.log("Tempo: " + tempo + " -> ms: " + ms);
    chordInitializer();
}

function chordInitializer(){
    clearInterval(cardId);
    CardId = null;
    clearInterval(metronomeId);
    metronomeId = null;
    console.log("Chords Initialized.. starting chain..")

    console.log("Millisecond actioned: " + ms)
    myQueue = new Queue(chordBank[random()]);
    myQueue.enqueue(chordBank[random()]);
    myQueue.enqueue(chordBank[random()]);
    myQueue.displayNode();

    cardId = setInterval(chordPractice, ms);
    metronomeId = setInterval(playClickSound, ms);
}

function chordPractice() {
    myQueue.dequeue();
    myQueue.enqueue(chordBank[random()]);
    myQueue.displayNode();
}

function stopChordPractice() {
    clearInterval(cardId);
    CardId = null;
    clearInterval(metronomeId);
    metronomeId = null;
    console.log("Clearing queue..");
    myQueue.dequeue();
    myQueue.dequeue();
    myQueue.dequeue();
    document.getElementById("queue1").innerHTML = "";
    document.getElementById("queue2").innerHTML = "";
    document.getElementById("queue3").innerHTML = "";
}

function playClickSound () {
    const metronome = new Audio('./Audio/NewMetronome.mp3')
    metronome.play();

}

