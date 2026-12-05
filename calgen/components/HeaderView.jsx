import { FormControlLabel, FormLabel, Grid, MenuItem, Radio, RadioGroup, Switch, TextField, Typography } from '@mui/material';
import Select from '@mui/material/Select';
import HowToUseView from '@/components/HowToUseView';
import * as Operator from '@/lib/models/Operator';

const LABEL_PROPS = {
  container: true,
  direction: 'row',
  size: { xs: 12, sm: 2 },
  sx: { justifyContent: { xs: 'flex-start', sm: 'flex-end' }, alignItems: 'center' }
}
const FIELD_PROPS = {
  container: true,
  direction: 'row',
  size: { xs: 12, sm: 4 },
  sx: { justifyContent: 'flex-start', alignItems: 'center', flexWrap: 'wrap' }
}

function SettingForm({ formLabel, fieldProps, children }) {
  return (
    <>
      <Grid {...LABEL_PROPS}>
        <FormLabel>{formLabel}</FormLabel>
      </Grid>
      <Grid {...FIELD_PROPS} {...fieldProps}>
        {children}
      </Grid>
    </>
  )
}

function HeaderView({ state, onSettingsChange, onGenerate }) {
  const { questionType, numberCount, numberDigits, count, blank, brackets, compare } = state
  let rangeMin = state.rangeMin
  rangeMin = isNaN(rangeMin) ? '' : rangeMin
  let rangeMax = state.rangeMax
  rangeMax = isNaN(rangeMax) ? '' : rangeMax
  const isDivideWithExtra = (Operator.DIVIDE_WITH_EXTRA_VAL & questionType) === Operator.DIVIDE_WITH_EXTRA_VAL
  const isCompare = compare === 1

  const settings = {
    questionType: questionType,
    rangeMin: rangeMin,
    rangeMax: rangeMax,
    numberCount: numberCount,
    numberDigits: numberDigits,
    count: count,
    blank: blank,
    brackets: brackets,
    compare: compare
  }

  let numberSettingLabel = (questionType & 0x0100) === 0 ? '数值范围' : '数字位数'
  let numberSettingDigit = numberCount
  if ((questionType & (Operator.DIVIDE_VAL | Operator.DIVIDE_WITH_EXTRA_VAL)) !== 0) {
    numberSettingLabel = (questionType & Operator.MULTIPLY_VAL) !== 0 ? '乘数/除数位数' : '除数数字位数'
    numberSettingDigit = numberCount - 1
  }
  if (questionType === Operator.DIVIDE_WITH_EXTRA_VAL) {
    numberSettingDigit = 1
  }

  const questionTypes = Operator.fromQuestionType(questionType)
  const operatorLabel = questionTypes.map(q => q.value).join("/")

  const doUpdate = newVal => {
    onSettingsChange(newVal, { ...settings, ...newVal })
  }

  return (
    <Grid className="noprint" container sx={{ justifyContent: 'center', alignItems: 'flex-start' }}>
      <Grid container size={{ xs: 12, lg: 9 }} spacing={3} sx={{ justifyContent: 'center', alignItems: 'center' }}>
        <SettingForm formLabel="题型" fieldProps={{ size: { xs: 10 } }}>
          <RadioGroup row sx={{ flexWrap: 'wrap' }} value={questionType} onChange={event => {
            const nextQuestionType = parseInt(event.target.value)
            doUpdate({
              questionType: nextQuestionType,
              ...(nextQuestionType === Operator.DIVIDE_WITH_EXTRA_VAL ? { compare: 0 } : {})
            })
          }}>
            <FormControlLabel value={Operator.ADD_VAL} control={<Radio color="primary" />} label="仅加法" />
            <FormControlLabel value={Operator.MINUS_VAL} control={<Radio color="primary" />} label="仅减法" />
            <FormControlLabel value={Operator.ADD_VAL | Operator.MINUS_VAL} control={<Radio color="primary" />} label="加法和减法" />
            <FormControlLabel value={Operator.MULTIPLY_VAL} control={<Radio color="primary" />} label="乘法" />
            <FormControlLabel value={Operator.DIVIDE_VAL} control={<Radio color="primary" />} label="除法" />
            <FormControlLabel value={Operator.DIVIDE_WITH_EXTRA_VAL} control={<Radio color="primary" />} label="除法+余数" />
            <FormControlLabel value={Operator.MULTIPLY_VAL | Operator.DIVIDE_VAL} control={<Radio color="primary" />} label="乘法和除法" />
            <FormControlLabel value={Operator.ADD_VAL | Operator.MINUS_VAL | Operator.MULTIPLY_VAL | Operator.DIVIDE_VAL} control={<Radio color="primary" />} label="四则运算" />
          </RadioGroup>
        </SettingForm>

        {!isDivideWithExtra && <SettingForm formLabel="数字个数">
          <Select value={numberCount} onChange={event => doUpdate({ numberCount: parseInt(event.target.value) })} >
            <MenuItem value={2}>2: (a {operatorLabel} b = z)</MenuItem>
            <MenuItem value={3}>3: (a {operatorLabel} b {operatorLabel} c = z)</MenuItem>
            <MenuItem value={4}>4: (a {operatorLabel} b {operatorLabel} c {operatorLabel} d = z)</MenuItem>
            <MenuItem value={5}>5: (a {operatorLabel} b {operatorLabel} c {operatorLabel} d {operatorLabel} e = z)</MenuItem>
          </Select>
        </SettingForm>}

        <SettingForm formLabel="题目数量">
          <TextField type="number" slotProps={{ inputLabel: { shrink: true }, htmlInput: { style: { textAlign: 'right' } } }} style={{ width: 72 }}
            min={1} max={2000} value={count}
            onChange={event => doUpdate({ count: Math.min(2000, parseInt(event.target.value) || 1) })} />
        </SettingForm>

        <SettingForm formLabel={numberSettingLabel}>
          {(questionType & 0x11100) === 0 && <>
            <TextField type="number" slotProps={{ inputLabel: { shrink: true }, htmlInput: { style: { textAlign: 'right' } } }} style={{ width: 72 }}
              min={-100000} max={rangeMax - 1} value={rangeMin}
              onChange={event => doUpdate({ rangeMin: parseInt(event.target.value) })} />
            <span className="calc-range-char">~</span>
            <TextField type="number" slotProps={{ inputLabel: { shrink: true }, htmlInput: { style: { textAlign: 'right' } } }} style={{ width: 72 }}
              min={rangeMin} max={100000} value={rangeMax}
              onChange={event => doUpdate({ rangeMax: parseInt(event.target.value) })} />
          </>}
          {(questionType & 0x11100) !== 0 && <>
            {Array.from(Array(numberSettingDigit), (_e, i) => {
              return <span key={`Key ${i}`} style={{ marginLeft: 20 }}>
                <Typography>{`数字${i + 1}`}</Typography>
                <TextField type="number" slotProps={{ inputLabel: { shrink: true }, htmlInput: { style: { textAlign: 'right' } } }} style={{ width: 72 }}
                  min={1} max={5} value={numberDigits[i]}
                  onChange={event => {
                    let newNumberDigits = numberDigits.slice(0)
                    newNumberDigits[i] = Math.min(5, parseInt(event.target.value) || 1)
                    doUpdate({ numberDigits: newNumberDigits });
                  }} />
              </span>
            })}
          </>}
        </SettingForm>

        {!isDivideWithExtra && !isCompare && <SettingForm formLabel="填空位置">
          <RadioGroup row sx={{ flexWrap: 'wrap' }} value={blank} onChange={event => doUpdate({ blank: parseInt(event.target.value) })}>
            <FormControlLabel value={2} control={<Radio color="primary" />} label="右边" />
            <FormControlLabel value={1} control={<Radio color="primary" />} label="左边" />
            <FormControlLabel value={3} control={<Radio color="primary" />} label="两边" />
          </RadioGroup>
        </SettingForm>}

        {!isDivideWithExtra && <SettingForm formLabel="包含括号">
          <FormControlLabel control={<Switch color="primary" checked={brackets === 1} onChange={event => doUpdate({ brackets: event.target.checked ? 1 : 0 })} />} />
        </SettingForm>}

        <SettingForm formLabel="比较大小">
          <FormControlLabel control={<Switch color="primary" checked={isCompare} onChange={event => {
            const nextCompare = event.target.checked ? 1 : 0
            doUpdate({
              compare: nextCompare,
              ...(nextCompare === 1 && isDivideWithExtra ? { questionType: Operator.DIVIDE_VAL } : {})
            })
          }} />} />
        </SettingForm>

        <SettingForm />
      </Grid>

      <Grid size={{ xs: 12, lg: 3 }} sx={{ mt: { xs: 3, lg: 0 }, order: { xs: 3, lg: 2 } }}>
        <HowToUseView />
      </Grid>

      <Grid size={{ xs: 12 }} container sx={{ mt: 2, justifyContent: 'center', order: { xs: 2, lg: 3 } }}>
        <button className="gen-button" onClick={() => onGenerate(questionType, rangeMin, rangeMax, numberCount, numberDigits, count, blank, brackets, compare)}>生成</button>
      </Grid>
    </Grid>
  )
}

export default HeaderView;