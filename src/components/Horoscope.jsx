import { useState } from 'react';
import { signs } from '../signs';

const Horoscope = () => {
  const [birthDate, setBirthDate] = useState('');
  const [sign, setSign] = useState(null);
  const [horoscope, setHoroscope] = useState('');

  const getZodiacSign = (date) => {
    const month = date.getMonth() + 1;
    const day = date.getDate();

    for (const s of signs) {
      const start = new Date(`2000-${s.start}`);
      const end = new Date(`2000-${s.end}`);
      const checkDate = new Date(`2000-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`);

      if (s.name === 'Capricorn') {
        if ((checkDate >= new Date('2000-12-22') && checkDate <= new Date('2000-12-31')) || (checkDate >= new Date('2000-01-01') && checkDate <= new Date('2000-01-19'))) {
          return s;
        }
      } else if (checkDate >= start && checkDate <= end) {
        return s;
      }
    }
    return null;
  };

  const getImageUrl = (imageName) => {
    return new URL(`../assets/images/${imageName}`, import.meta.url).href;
  }

  const handleDateChange = (e) => {
    setBirthDate(e.target.value);
    const date = new Date(e.target.value);
    const zodiacSign = getZodiacSign(date);
    setSign(zodiacSign);
    if (zodiacSign) {
      setHoroscope(`Este es el horóscopo para ${zodiacSign.name_es}. ¡Ten un gran día!`);
    }
  };

  return (
    <div className="horoscope-container">
      <h2 className="title">Horóscopo</h2>
      <label htmlFor="birthdate">Ingresa tu fecha de nacimiento:</label>
      <input type="date" id="birthdate" value={birthDate} onChange={handleDateChange} />
      {sign && (
        <div className="horoscope-result">
          <h3>Tu signo es {sign.name_es}</h3>
          <img src={getImageUrl(sign.image)} alt={sign.name_es} width="100" />
          <p>{horoscope}</p>
        </div>
      )}
    </div>
  );
};

export default Horoscope;
