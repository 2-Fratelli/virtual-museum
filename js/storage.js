(() => {
 const KEY="museoFilosofia_v2";
 const fresh=()=>({started:false,currentRoom:"lobby",unlocked:["lobby"],visited:["lobby"],introsSeen:[],examined:[],exhibitQuiz:{},roomQuiz:{},rewards:[],completedRooms:[],diary:["Tu recorrido por el museo está por comenzar."]});
 let state;
 function load(){try{state={...fresh(),...(JSON.parse(localStorage.getItem(KEY))||{})};}catch{state=fresh();}return state;}
 function get(){return state||load()}function save(){localStorage.setItem(KEY,JSON.stringify(get()))}
 function reset(){state=fresh();save();return state}
 function log(s){get().diary.unshift(s);save()}
 window.Store={load,get,save,reset,log};load();
})();