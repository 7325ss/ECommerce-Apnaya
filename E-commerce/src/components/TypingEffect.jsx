import React, { useState, useEffect } from 'react';
 
const TypingEffect = ({data}) => {
  const text = data;
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  const [out, setOut] = useState('');
 
  useEffect(() => {
    const t = setTimeout(() => {
      setOut(text.slice(0, i));
      setI(del ? i - 1 : i + 1);
      if (i === text.length) setDel(true);
      if (i === 2 && del) setDel(false);
    }, 50);
    return () => clearTimeout(t);
  }, [i, del]);
 
  return <div style={{ fontFamily: 'monospace', fontSize: '24px' }}>{out}</div>;
};
 
export default TypingEffect;