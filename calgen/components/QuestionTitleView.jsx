function QuestionTitleView({ count, compare, title: customTitle, subtitle }) {
  const title = customTitle || (compare === 1 ? '小学数学比较大小练习' : '小学数学计算题')
  return (
    <section className='question-title-cont'>
      <h2>{title}&nbsp;&nbsp;(共{count}题）</h2>
      {subtitle && <p className='question-title-subtitle'>{subtitle}</p>}
      <h3 className='question-title-meta'>
        <span className='question-title-field'>班级：<span className="question-title-underscore" /></span>
        <span className='question-title-field'>姓名：<span className="question-title-underscore" /></span>
        <span className='question-title-field'>学号：<span className="question-title-underscore" /></span>
      </h3>
    </section>
  )
}

export default QuestionTitleView