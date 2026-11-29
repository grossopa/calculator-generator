import { quickGroups } from '@/lib/calc/quickExercises'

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
                <button key={button.key} type='button' className='quickbar-btn' onClick={() => onQuick(button.options)}>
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
