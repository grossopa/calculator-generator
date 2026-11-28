const quickGroups = [
  {
    title: '基础加减',
    buttons: [
      { label: '10以内加法', options: { questionType: 1, rangeMin: 0, rangeMax: 10, numberCount: 2, count: 50, blank: 2, brackets: 0 } },
      { label: '10以内减法', options: { questionType: 16, rangeMin: 0, rangeMax: 10, numberCount: 2, count: 50, blank: 2, brackets: 0 } },
      { label: '20以内加法', options: { questionType: 1, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0 } },
      { label: '20以内减法', options: { questionType: 16, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0 } },
    ],
  },
  {
    title: '加减混合',
    buttons: [
      { label: '20以内加减法', options: { questionType: 17, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0 } },
      { label: '20以内加减法(两边）', options: { questionType: 17, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 3, brackets: 0 } },
      { label: '100以内加减法', options: { questionType: 17, rangeMin: 0, rangeMax: 100, numberCount: 2, count: 50, blank: 2, brackets: 0 } },
      { label: '100以内加减法(两边）', options: { questionType: 17, rangeMin: 0, rangeMax: 100, numberCount: 2, count: 50, blank: 3, brackets: 0 } },
      { label: '20以内三个数加减', options: { questionType: 17, rangeMin: 0, rangeMax: 20, numberCount: 3, count: 50, blank: 2, brackets: 0 } },
      { label: '100以内三个数加减', options: { questionType: 17, rangeMin: 0, rangeMax: 100, numberCount: 3, count: 50, blank: 2, brackets: 0 } },
    ],
  },
  {
    title: '乘法',
    buttons: [
      { label: '个位数乘法', options: { questionType: 256, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [1, 1] } },
      { label: '十位乘个位数', options: { questionType: 256, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [2, 1] } },
      { label: '两位数乘两位数', options: { questionType: 256, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [2, 2] } },
      { label: '三位数乘一位数', options: { questionType: 256, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [3, 1] } },
    ],
  },
  {
    title: '除法',
    buttons: [
      { label: '个位除法', options: { questionType: 4096, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [1] } },
      { label: '个位余数除法', options: { questionType: 65536, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [1] } },
      { label: '十位除法', options: { questionType: 4096, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [2] } },
      { label: '十位余数除法', options: { questionType: 65536, rangeMin: 0, rangeMax: 20, numberCount: 2, count: 50, blank: 2, brackets: 0, numberDigits: [2] } },
    ],
  },
  {
    title: '混合运算',
    buttons: [
      { label: '乘除混合', options: { questionType: 4352, rangeMin: 0, rangeMax: 20, numberCount: 3, count: 50, blank: 2, brackets: 0, numberDigits: [1, 1, 1] } },
    ],
  },
]

function QuickBarView({ onQuick }) {
  return (
    <aside className='quickbar-panel noprint' aria-label='快捷题型'>
      <h2 className='quickbar-title'>快捷题型</h2>
      <p className='quickbar-hint'>点击即生成 50 道练习</p>
      <div className='quickbar-groups'>
        {quickGroups.map(group =>
          <section key={group.title} className='quickbar-group'>
            <h3 className='quickbar-group-title'>{group.title}</h3>
            <div className='quickbar-list'>
              {group.buttons.map(button =>
                <button key={button.label} type='button' className='quickbar-btn' onClick={() => onQuick(button.options)}>
                  {button.label}
                </button>
              )}
            </div>
          </section>
        )}
      </div>
    </aside>
  )
}

export default QuickBarView