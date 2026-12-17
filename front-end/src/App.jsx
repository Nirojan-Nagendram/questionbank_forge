import { useState } from 'react';
import './App.css';

function App() {
  const additonalOptions = ['Reuse previous questions', 'Exam questions only', 'strict topic-relevant questions']
  // list of chosen options and updater function
  const [subject, setSubject] = useState('');
  const [qualification, setQualification] = useState('');
  const [levels, setLevels] = useState([]);
  const [topicCategory, setTopicCategory] = useState([]);
  const [topics, setTopics] = useState([]);
  const [chosenOptions, setChosenOptions] = useState([])
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [className, setClassName] = useState('');
  const [classNo, setClassNo] = useState('');


  const subject_list = ['Maths', 'Physics', 'Chemistry', 'Biology']
  const topic_list = ['All', 'Algebra', 'Geometry', 'Number', 'Statistics', 'Ratio']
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
  const handleAll = (list, set) => {
    set(list.filter((item) => item !== 'All'));
  };
  const handleClear = () => {
    setSubject("");
    setQualification("");
    setLevels([]);
    setTopicCategory([]);
    setTopics([]);
    setChosenOptions([]);
  }
  const handleClassSave = () => {
    // || is OR
    if (!className.trim() || !classNo.trim()) return;
    const newClass = { id: Date.now(), className, classNo, subject, qualification, levels, topicCategory, topics, options: chosenOptions }
    setClasses([...classes, newClass]);
    setSelectedClass(String(newClass.id));
    setClassName('');
    setClassNo('');
  };

  const handleClassDelete = () => {
    setClasses(classes.filter((c) => String(c.id) !== selectedClass));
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

  return (
    <div className="app-wrapper">
      <h1>QuestionBank Forge</h1>
      <p> This web app splits and remixs worksheets, which allows you to customise to students needs</p>
      <div className="content-row">
        <aside className="left-sidebar">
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
                      handleToggle(levels, lvl, setLevels);
                      handleAll(availableQual_Lvl, setLevels);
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
                      handleToggle(topicCategory, item, setTopicCategory);
                      handleAll(topic_list, setTopicCategory);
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
                      handleToggle(topics, top, setTopics);
                      handleAll(availableQual_Top, setTopics);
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