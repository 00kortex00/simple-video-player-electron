import { useEffect, useState } from 'react';
import './global.css';
import style from './style.module.css';
import { getVideoPath } from './utils/getVideoPath';

function App(): React.JSX.Element {
  const [videoPath, setVideoPath] = useState<string>();

  useEffect(() => {
    getVideoPath().then(setVideoPath);
  }, [])

  function getVideoType() {
    if(!videoPath) return;
    const pathArr = videoPath.split('.');
    return pathArr[pathArr.length - 1];
  }

  return (
    <>
      <video className={style.video} controls autoPlay>
        {videoPath && <source src={`file:///${videoPath}`} type={`video/${getVideoType()}`} />}
        
      </video>
    </>
  )
}

export default App
