import { useState } from 'react';
import './App.css';

function App() {
  //who's logged in & last user stored
  const [username, setUsername] = useState(() => localStorage.getItem('lastUser') || '');
  const [nameInput, setNameInput] = useState(''); // being typed
  // list of chosen options and updater function
  const [subject, setSubject] = useState('');
  const [qualification, setQualification] = useState('');
  const [levels, setLevels] = useState([]);
  const [topicCategory, setTopicCategory] = useState([]);
  const [topics, setTopics] = useState([]);
  const [chosenOptions, setChosenOptions] = useState([])
  const [classes, setClasses] = useState(() => {
    const saved = localStorage.getItem(`classes:${localStorage.getItem('lastUser')}`);
    return JSON.parse(saved) || [];
  });
  const [selectedClass, setSelectedClass] = useState('');
  const [className, setClassName] = useState('');
  const [classNo, setClassNo] = useState('');


  const subject_list = ['Maths', 'Physics', 'Chemistry', 'Biology']
  const topic_list = ['All', 'Algebra', 'Geometry', 'Number', 'Statistics', 'Ratio']
  const additonalOptions = ['Reuse previous questions', 'Exam questions only', 'strict topic-relevant questions']
  const qual_lvl = {
    KS3: ['All', 'Easy', 'Medium', 'Hard'],
    GCSE: ['All', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    AS_Alevel: ['All', 'D', 'C', 'B', 'A', 'A*']
  }
  const qual_topic = {
    KS3: ['All', 'fractions', 'addition'],
    GCSE: ['All', 'quadratics', 'linear graphs'],
    AS_Alevel: ['All', 'differentiation', 'binomial expansion']
  }

  const availableQual_Lvl = qual_lvl[qualification] || [];
  const availableQual_Top = qual_topic[qualification] || [];


  const handleLogin = (e) => {
    // prevents reloading page and losing states
    e.preventDefault();
    const name = nameInput.trim().toLowerCase();
    if (!name) return;
    setUsername(name);
    localStorage.setItem('lastUser', name);
    setClasses(JSON.parse(localStorage.getItem(`classes:${name}`)) || []);
  }

  const handleLogout = () => {
    setUsername('');
    setNameInput('');
    setClasses([]);
    setSelectedClass('');
    setClassName('');
    setClassNo('');
    handleClear();   // resets subject, qualification, levels, topics, options
  };

  // Universal toggle function
  const handleToggle = (list, i, set) => {
    // if option is already chosen
    if (list.includes(i)) {
      // remove option if already ticked from chosen options
      set(list.filter((item) => item !== i));
    }
    else {
      //if not ticked, set option in chosen options
      // ... creates a new array with new option
      set([...list, i]);
    }
  }
  const handleAll = (options, selected, set) => {
    set(selected.length === options.length ? [] : options);
  };
  const handleClear = () => {
    setSubject("");
    setQualification("");
    setLevels([]);
    setTopicCategory([]);
    setTopics([]);
    setChosenOptions([]);
  }

  // replaces setClasses + localStorage 
  const updateClasses = (newClasses) => {
    setClasses(newClasses);
    localStorage.setItem(`classes:${username}`, JSON.stringify(newClasses));
  };

  const handleClassSave = () => {
    // || is OR
    if (!className.trim() || !classNo.trim()) return;
    const newClass = { id: Date.now(), className, classNo, subject, qualification, levels, topicCategory, topics, options: chosenOptions }
    updateClasses([...classes, newClass]);
    setSelectedClass(String(newClass.id));
    setClassName('');
    setClassNo('');
  };

  const handleClassDelete = () => {
    updateClasses(classes.filter((c) => String(c.id) !== selectedClass));
    setSelectedClass('');
    handleClear();
  }


  const handleClassChange = (e) => {
    const id = e.target.value;
    setSelectedClass(id);
    const found = classes.find((c) => String(c.id) == id);
    if (found) {
      setSubject(found.subject);
      setQualification(found.qualification)
      setLevels(found.levels);
      setTopicCategory(found.topicCategory)
      setTopics(found.topics);
      setChosenOptions(found.options);
    }
  }

  const handleSavebutton = () => { }
  const handlePrintbutton = () => { }

  if (!username) {
    return (
      <div className="login-wrapper">
        {/* form contains inputs that are submitted together */}
        <form onSubmit={handleLogin} >
          <input value={nameInput} onChange={(e) => setNameInput(e.target.value)} placeholder='Username:' />
          <button>Log in</button>
        </form>
        <p>*Username just stores your class specific settings</p>
      </div>
    );
  }
  return (
    <div className="app-wrapper">
      <h1>QuestionBank Forge</h1>
      <p> This web app splits and remixs worksheets, which allows you to customise to students needs</p>
      <div className="content-row">
        <aside className="left-sidebar">
          <p>User: {username}</p>
          <input value={className} type="text" placeholder='Enter new class here:'
            onChange={(e) => setClassName(e.target.value)}></input>
          <input value={classNo} type="number" placeholder='How many in the class:'
            onChange={(e) => setClassNo(e.target.value)}></input>
          <button onClick={handleClassSave} style={{ fontSize: "20px" }}>Save Class & Settings</button>
          <select value={selectedClass} id="0" onChange={handleClassChange} style={{ width: "200px" }}>
            <option value="">None</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>{c.className}</option>))}
          </select>
          <button onClick={handleClassDelete} disabled={!selectedClass} style={{ fontSize: "20px" }}>Delete Class</button>
          <button onClick={handleLogout} style={{ fontSize: "20px", marginTop: "250px" }}>Logout</button>
        </aside>
        <main className="main-area">
          <p> Subject?  {subject}</p>
          <select value={subject} id="1" onChange={(e) => setSubject(e.target.value)}>
            <option value="">None</option>
            {subject_list.map((c) => (
              <option key={c} value={c}>{c}</option>))}
          </select>
          <p> Qualification?  {qualification}</p>
          <select value={qualification} id="2" onChange={(e) => {
            setQualification(e.target.value);
            setLevels([]);
          }
          }>
            <option value="">None</option>
            {Object.keys(qual_lvl).map((c) => (
              <option key={c} value={c}>{c}</option>))}
          </select>
          <p> Level(s)?{levels.join(', ')}</p>
          <div className='checkbox-list' style={{ flexDirection: "row" }}>
            {availableQual_Lvl.length === 0 ? (
              <span>Select a qualification first</span>) : (
              availableQual_Lvl.map((lvl) => (
                <label key={lvl} className='checkbox-item'>
                  <input type="checkbox"
                    checked={levels.includes(lvl)}
                    onChange={() => {
                      if (lvl === 'All') handleAll(availableQual_Lvl, levels, setLevels);
                      else handleToggle(levels, lvl, setLevels);
                    }} />
                  <span>{lvl}</span>
                </label>
              ))
            )}
          </div>
          <p> Topic(s)?{topicCategory.join(', ')} | {topics.join(', ')}</p>
          <div className='checkbox-list' style={{ flexDirection: "row" }}>
            {availableQual_Top.length === 0 ? (
              <span>Select a qualification first</span>) : (
              topic_list.map((item) => (
                <label key={item} className='checkbox-item'>
                  <input type="checkbox"
                    checked={topicCategory.includes(item)}
                    onChange={() => {
                      if (item === 'All') handleAll(topic_list, topicCategory, setTopicCategory);
                      else handleToggle(topicCategory, item, setTopicCategory);
                    }} />
                  <span>{item}</span>
                </label>
              ))
            )}
          </div>
          <div className='checkbox-list' style={{ flexDirection: "row" }}>
            {availableQual_Top.length === 0 ? (
              <span>Select a qualification first</span>) : (
              availableQual_Top.map((top) => (
                <label key={top} className='checkbox-item'>
                  <input type="checkbox"
                    checked={topics.includes(top)}
                    onChange={() => {
                      if (top === 'All') handleAll(availableQual_Top, topics, setTopics);
                      else handleToggle(topics, top, setTopics);
                    }} />
                  <span>{top}</span>
                </label>
              ))
            )}
          </div>
          <p> Additional options?</p>
          <div className='checkbox-list'>
            {additonalOptions.map((option) => (
              <label key={option} className='checkbox-item'>
                <input type="checkbox"
                  checked={chosenOptions.includes(option)}
                  onChange={() => handleToggle(chosenOptions, option, setChosenOptions)} />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </main>
        <aside className="left-sidebar">
          <button onClick={handleClear} style={{ fontSize: "30px", marginBottom: "500px" }}>Clear Settings</button>
          <button onClick={handleSavebutton}>Save</button>
          <button onClick={handlePrintbutton}>Print</button>
        </aside>
      </div>
    </div >
  );
}

export default App;