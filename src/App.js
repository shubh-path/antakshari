import React, { useMemo, useState } from 'react';
import './App.css';

function Welcome({ onCreate }) {
  return (
    <div className="welcome-card">
      <h2 className="welcome-title">Welcome Team Arena 🎶</h2>
      <p className="welcome-sub">Click below to create teams and start the game.</p>
      <div style={{display:'flex', justifyContent:'center', gap:12}}>
        <button className="btn btn-primary" onClick={onCreate}>Create Teams</button>
      </div>
    </div>
  );
}

function TeamPanel({ title, players, currentPlayer, orderList, currentIndex }) {
  return (
    <div className="team-panel">
      <div className="team-title"><span>{title}</span><span>Score: {players.score ?? ''}</span></div>
      {players.list && players.list.length === 0 && <div style={{color:'#64748b'}}>No players yet</div>}
      {players.list && players.list.map((p, idx) => {
        const isCurrent = p === currentPlayer;
        const used = orderList.indexOf(p) < currentIndex;
        const cls = `player ${isCurrent ? 'active' : ''} ${used ? 'used' : ''}`;
        return <div key={idx} className={cls}>{idx+1}. <span>{p}</span> <span>{isCurrent ? 'Current' : ''}</span></div>;
      })}
    </div>
  );
}

export default function App(){
  const defaultPlayers = useMemo(()=> [
    'Venkat','Yogesh','Anil','Sudam','Abhishek','Ankush',
    'Rajat','Aniket','Shailesh','Rugveda','Shamali','Amartya',
    'Gaurav','Nayab','Ankita','Sneha M',
    'Vasudha','Harshal','Ashish','Sidh',
    'Chaitanya','Sneha S','Akshay','Manasi'
  ]);
  const defaultSongs = useMemo(()=>['Behti Hawa Sa Tha woh: 3 idiots',
                                    'Tuzh me Rab dikhta hai: Rab ne Bana di Jodi',
                                    'Channa Mereya: ADHM',
                                    'Dil Chahata Hai: Dil Chahata Hai',
                                    'Pardesiya: Mr Natwarlal',
                                    'Pehla Nasha: Jo Jeeta Wohi Sikandar',
                                    'Kal Ho Naa Ho: Kal Ho Naa Ho',
                                    'Agar Tum Saath Ho: Tamasha',
                                    'Lungi Dance: Chennai Express',
                                    'Ek ladki ko dekha to aisa laga: 1942 A Love Story',
                                    'Choo Loon: The local train',
                                    'Swades: Swades'
                                  ],[]);
  const englishLyrics = useMemo(()=>[
    'He was like the blowing wind, He was like a flying kite, Where did he go? Find him.',
    'You are the coolness of my eyes, you are the knock of my heart. I dont know anything else, I just know this. I see God in you, my friend. What can I do?',
    'Ok, I am leaving, remember me in your prayers. Keep my mention on your tongue. Keep my good deeds in the treasure chest of your heart. Keep my greetings in your letters and stars.',
    'Heart wants, these bright days never pass. Heart wants, we never live without friends!',
    'O Foreigner!!!!! Foreigner, it is true that everyone says my heart, I have given it to you.',
    'Even if you dont say anything, I have heard it. That the companion of love has chosen me. Choosed... I have heard it! First intoxication, first high.New love, new anticipation.',
    'Every moment life is changing its form. Sometimes there is shadow sometimes there is light. Live every moment to the fullest, whatever the situtation is. Coz Tomorrow may or may not be.',
    'I feel that the talks of the heart is cheating by words. whether you are with me or not. what difference does it make, life was cruel, it is cruel if you are with me',
    'When this song plays at the disco, you will have to come to the floor, lift your lungi, and demonstrate your steps.',
    'When I saw a girl, it felt like, like a blooming rose, like a poetic dream,like a ray of sunshine',
    'I stand there today as well. My heart is still restless. I stand there today as well, waiting for you. If you ever touch me Dont lose me day and night You are the foundation of my sight........HINT: 19/11/2023',
    'This country is yours, your homeland, it calls out to you. This is a bond that can never be broken. How will you forget the fragrance of the soil? Wherever you go, you will return.'
  ],[])

  const [showWelcome, setShowWelcome] = useState(true);

  // Game states
  const [players] = useState(defaultPlayers);
  const [teamA, setTeamA] = useState([]);
  const [teamB, setTeamB] = useState([]);
  const [teamAOrder, setTeamAOrder] = useState([]);
  const [teamBOrder, setTeamBOrder] = useState([]);
  const [currentAIndex, setCurrentAIndex] = useState(0);
  const [currentBIndex, setCurrentBIndex] = useState(0);

  const [songs] = useState(defaultSongs);
  const [songIndex, setSongIndex] = useState(0);
  const [revealSong, setRevealSong] = useState(false);
  const [songSkipped, setSongSkipped] = useState(false);

  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);

  function shuffleArray(arr){
    const a = [...arr];
    for(let i=a.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }

  function createTeams(){
    // create and set teams, random split 12/12
    const shuffled = shuffleArray(players);
    const A = shuffled.slice(0,12);
    const B = shuffled.slice(12,24);
    setTeamA(A);
    setTeamB(B);
    setTeamAOrder(shuffleArray(A));
    setTeamBOrder(shuffleArray(B));
    setCurrentAIndex(0);
    setCurrentBIndex(0);
    setSongIndex(0);
    setRevealSong(false);
    setSongSkipped(false);
    setScoreA(0);
    setScoreB(0);
    setShowWelcome(false);
  }

  function shuffleTeams(){
    createTeams();
  }

  function teamCorrect(team){
    if(songIndex >= songs.length) return;
    if(team === 'A'){
      setScoreA((s)=>s+1);
    } else {
      setScoreB((s)=>s+1);
    }
    setRevealSong(true);
    setSongSkipped(false);
  }

  function showSongName(){
    setRevealSong(true);
  }

  function skipSong(){
    if(songIndex >= songs.length-1){
      setSongIndex(songs.length);
      setRevealSong(false);
      setSongSkipped(true);
      return;
    }
    setSongIndex((i)=>i+1);
    setRevealSong(false);
    setSongSkipped(true);
    setCurrentAIndex((i)=>Math.min(i+1, teamAOrder.length));
    setCurrentBIndex((i)=>Math.min(i+1, teamBOrder.length));
  }

  function nextSong(){
    if(songIndex >= songs.length-1){
      setSongIndex(songs.length);
      setRevealSong(false);
      return;
    }
    setSongIndex((i)=>i+1);
    setRevealSong(false);
    setSongSkipped(false);
    setCurrentAIndex((i)=>Math.min(i+1, teamAOrder.length));
    setCurrentBIndex((i)=>Math.min(i+1, teamBOrder.length));
  }

  const currentAPlayer = teamAOrder[currentAIndex] || '-';
  const currentBPlayer = teamBOrder[currentBIndex] || '-';

  return (
    <div className="app">
      {showWelcome ? (
        <Welcome onCreate={createTeams} />
      ) : (
        <div className="main-layout">
          <div className="header">
            <h1>Online Antakshari</h1>
            <p>Team A (left) • Team B (right) • Players picked randomly, once each</p>
          </div>

          <div className="panels-row">
            <TeamPanel title="Team A" players={{list:teamA, score:scoreA}} currentPlayer={currentAPlayer} orderList={teamAOrder} currentIndex={currentAIndex} />
            <div className="song-panel">
              <h2>{songIndex < songs.length ? `Song ${songIndex+1}` : 'No more songs'}</h2>
              <div className="song-name">{songIndex < songs.length ? (revealSong ? songs[songIndex] : englishLyrics[songIndex]) : 'All songs finished.'}</div>
              {songSkipped && <div style={{color:'#b45309'}}> (Skipped) </div>}
              <div style={{display:'flex', gap:8, justifyContent:'center', marginTop:8}}>
                <button className="btn btn-green" onClick={()=>teamCorrect('A')} disabled={teamA.length===0}>Team A Correct</button>
                <button className="btn btn-primary" onClick={()=>teamCorrect('B')} disabled={teamB.length===0}>Team B Correct</button>
              </div>
              <div style={{marginTop:10}}>
                <div>Current A: <strong>{currentAPlayer}</strong></div>
                <div>Current B: <strong>{currentBPlayer}</strong></div>
              </div>
            </div>
            <TeamPanel title="Team B" players={{list:teamB, score:scoreB}} currentPlayer={currentBPlayer} orderList={teamBOrder} currentIndex={currentBIndex} />
          </div>

          <div className="controls" style={{marginTop:16}}>
            <button className="btn btn-plain" onClick={shuffleTeams}>Shuffle Teams</button>
            <button className="btn btn-plain" onClick={()=>{
              // reset to welcome + clear teams
              setShowWelcome(true);
              setTeamA([]);
              setTeamB([]);
              setTeamAOrder([]);
              setTeamBOrder([]);
              setCurrentAIndex(0);
              setCurrentBIndex(0);
              setScoreA(0);
              setScoreB(0);
              setSongIndex(0);
              setRevealSong(false);
            }}>Reset</button>

            <button className="btn btn-yellow" onClick={showSongName} disabled={teamA.length===0 && teamB.length===0}>Show Song Name</button>
            <button className="btn btn-plain" onClick={skipSong} disabled={teamA.length===0 && teamB.length===0}>Skip Song</button>
            <button className="btn btn-plain" onClick={nextSong} disabled={teamA.length===0 && teamB.length===0}>Next Song</button>
          </div>

          <div className="footer">Note: Song names remain hidden until 'Show Song Name' is clicked. Each player is picked randomly and only once.</div>
        </div>
      )}
    </div>
  );
}
