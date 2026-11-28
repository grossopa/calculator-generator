const buttons1 = [
  { label: "10以内加法", options: { questionType: 1, rangeMin: 0, rangeMax: 10, numberCount: 2, count: 50, blank: 2, brackets: 0 } },
  { label: "10以内减法", options: { questionType: 16, rangeMin: 0, rangeMax: 10, numberCount: 2, count: 50, blank: 2, brackets: 0 } },
  { label: "20以内加法", options: { questionType: 1, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0 } },
  { label: "20以内减法", options: { questionType: 16, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0 } },
  { label: "20以内加减法", options: { questionType: 17, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0 } },
  { label: "20以内加减法(两边）", options: { questionType: 17, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 3, brackets: 0 } },
  { label: "100以内加减法", options: { questionType: 17, rangeMin: 0, rangeMax: 100, numberCount: 2, count: 50, blank: 2, brackets: 0 } },
  { label: "100以内加减法(两边）", options: { questionType: 17, rangeMin: 0, rangeMax: 100, numberCount: 2, count: 50, blank: 3, brackets: 0 } },
  { label: "20以内三个数加减", options: { questionType: 17, rangeMin: 0, rangeMax: 20, numberCount: 3, count: 50, blank: 2, brackets: 0 } },
  { label: "100以内三个数加减", options: { questionType: 17, rangeMin: 0, rangeMax: 100, numberCount: 3, count: 50, blank: 2, brackets: 0 } }
]
const buttons2 = [
  { label: "个位数乘法", options: { questionType: 256, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [1,1] } },
  { label: "十位乘个位数", options: { questionType: 256, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [2,1] } },
  { label: "两位数乘两位数", options: { questionType: 256, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [2,2] } },
  { label: "三位数乘一位数", options: { questionType: 256, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [3,1] } },
  { label: "个位除法", options: { questionType: 4096, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [1] } },
  { label: "个位余数除法", options: { questionType: 65536, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [1] } },
  { label: "十位除法", options: { questionType: 4096, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [2] } },
  { label: "十位余数除法", options: { questionType: 65536, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [2] } },
  { label: "乘除混合", options: { questionType: 4352, rangeMin: 0, rangeMax: 20, numberCount: 3, count: 50, blank: 2, brackets: 0, numberDigits: [1,1,1] } },
]

function QuickBarView({ onQuick }) {
  const quickButton = b =>
    <button key={b.label} className='quickbar-btn' onClick={() => onQuick(b.options)}>{b.label}</button>

  return (
    <div>
      <section className='quickbar-cont noprint'>
        {buttons1.map(quickButton)}
      </section>
      <section className='quickbar-cont noprint'>
        {buttons2.map(quickButton)}
      </section>
    </div>
  )
}

export default QuickBarView