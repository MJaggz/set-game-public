
// Each entry is an array of 3 dataset keys
const confirmedSets = [];

// Set to prevent duplicate storage of same set
const confirmedSetIds = new Set();


 //Builds a unique ID for a set and orrder does not matter.
function buildSetId(cardA, cardB, cardC) {
  const keys = [
    cardA.dataset.key,
    cardB.dataset.key,
    cardC.dataset.key
  ];

  //Sort so abc = cba equals
  keys.sort();

  return keys.join("||");
}


 //Saves a confirmed set returns true if stored and false if already stored. 
function saveConfirmedSet(cardA, cardB, cardC) {

  const id = buildSetId(cardA, cardB, cardC);

  //If already saved, don't store again
  if (confirmedSetIds.has(id)) {
    return false;
  }

  confirmedSetIds.add(id);

  //Store snapshot of keys not dom
  confirmedSets.push([
    cardA.dataset.key,
    cardB.dataset.key,
    cardC.dataset.key
  ]);

  return true;
}


//Clears all stored sets (call on ng and reset)
function clearConfirmedSets() {
  confirmedSets.length = 0;
  confirmedSetIds.clear();
}


 //Returns number of confirmed sets 
function getConfirmedSetCount() {
  return confirmedSets.length;
}
