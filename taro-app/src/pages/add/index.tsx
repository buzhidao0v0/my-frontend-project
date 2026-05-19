import { useState } from 'react'
import { View, Text, Image, Input, Textarea, Picker, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useStore, AwardCategory } from '../../store'
import { getThemeColors } from '../../styles/themes'

import './index.scss'

type Step = 'upload' | 'scanning' | 'form'

const categoryOptions = ['科创竞赛', '文化艺术', '体育竞技', '社会实践']

export default function AddRecord() {
  const { addRecord } = useStore()
  const t = getThemeColors()

  const [step, setStep] = useState<Step>('upload')
  const [preview, setPreview] = useState<string | null>(null)
  const [category, setCategory] = useState<AwardCategory>('科创竞赛')
  const [formData, setFormData] = useState({
    competitionName: '', awardLevel: '', date: '',
    studentId: '20210001', studentName: '张三', major: '计算机科学与技术', className: '计科2101',
    workName: '', teamName: '', teamSize: '1', advisor: '', rank: '', level: '', remarks: ''
  })

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSimulateUpload = () => {
    setPreview('https://images.unsplash.com/photo-1766722906733-609eebf3b63a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZXJ0aWZpY2F0ZSUyMGF3YXJkfGVufDF8fHx8MTc3ODgzNjYzOXww&ixlib=rb-4.1.0&q=80&w=1080')
    setStep('scanning')
    setTimeout(() => {
      setFormData(prev => ({
        ...prev, competitionName: '全国大学生互联网+创新创业大赛', awardLevel: '省级金奖', date: '2023-08-20', level: '省级'
      }))
      setCategory('科创竞赛')
      setStep('form')
      Taro.showToast({ title: '数据提取成功', icon: 'success' })
    }, 2000)
  }

  const handleSubmit = () => {
    if (!formData.competitionName || !formData.awardLevel) {
      Taro.showToast({ title: '请填写必填项', icon: 'none' })
      return
    }
    addRecord({ category, image: preview || '', ...formData, teamSize: parseInt(formData.teamSize) || 1 })
    Taro.showToast({ title: '记录已保存', icon: 'success' })
    Taro.switchTab({ url: '/pages/home/index' })
  }

  const pageStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column' as const,
    backgroundColor: t.bg,
    position: 'relative' as const,
    fontFamily: t.font,
  }

  const headerStyle = {
    padding: '56px 24px 20px',
    position: 'sticky' as const,
    top: 0,
    zIndex: 10,
    backgroundColor: t.surface,
    borderBottom: `1px solid ${t.border}`,
  }

  const titleStyle = {
    fontSize: '18px',
    fontWeight: '600' as const,
    color: t.text,
    paddingRight: '96px',
  }

  const scrollStyle = {
    flex: 1,
    padding: '24px',
  }

  // Upload step
  const uploadStepStyle = {
    height: '60vh',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  }

  const uploadTitleStyle = { fontSize: '18px', fontWeight: '500' as const, color: t.text }

  const uploadSubtitleStyle = { fontSize: '13px', color: t.textMuted, marginTop: '4px' }

  const uploadZoneStyle = {
    width: '100%',
    maxWidth: '320px',
    aspectRatio: '4/3',
    backgroundColor: t.surfaceContainer,
    border: `2px dashed ${t.border}`,
    borderRadius: t.radius,
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginTop: '32px',
  }

  const uploadIconBoxStyle = {
    padding: '12px',
    backgroundColor: t.surfaceElevated,
    borderRadius: '50%',
    marginBottom: '16px',
  }

  const uploadHintStyle = { fontSize: '13px', color: t.textMuted, fontWeight: '500' as const }

  const uploadInfoStyle = {
    display: 'flex',
    alignItems: 'center' as const,
    gap: '8px',
    fontSize: '11px',
    color: t.textMuted,
    fontWeight: '500' as const,
    marginTop: '24px',
  }

  // Scanning step
  const scanningStepStyle = {
    height: '60vh',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  }

  const scanPreviewStyle = {
    position: 'relative' as const,
    width: '256px',
    height: '192px',
    borderRadius: t.radius,
    overflow: 'hidden' as const,
    border: `1px solid ${t.border}`,
    boxShadow: t.shadow,
  }

  const scanImageStyle = { width: '100%', height: '100%', opacity: 0.5 }

  const scanOverlayStyle = {
    position: 'absolute' as const,
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.1)',
  }

  const scanLineStyle = {
    position: 'absolute' as const,
    left: 0,
    right: 0,
    height: '2px',
    backgroundColor: t.primary,
    boxShadow: `0 0 15px 2px ${t.primary}`,
  }

  const scanStatusStyle = {
    display: 'flex',
    alignItems: 'center' as const,
    gap: '12px',
    color: t.textMuted,
    marginTop: '32px',
  }

  // Form step
  const aiBannerStyle = {
    backgroundColor: t.primaryContainer || 'rgba(255,255,255,0.1)',
    padding: '16px',
    borderRadius: t.radius,
    display: 'flex',
    alignItems: 'flex-start' as const,
    gap: '12px',
    color: t.onPrimaryContainer || t.primaryText,
    marginBottom: '24px',
  }

  const sectionCardStyle = {
    backgroundColor: t.surface,
    borderRadius: t.radius,
    padding: '20px',
    border: `1px solid ${t.border}`,
    boxShadow: t.shadow,
    marginBottom: '20px',
  }

  const sectionTitleStyle = {
    fontSize: '13px',
    fontWeight: '600' as const,
    color: t.text,
    marginBottom: '20px',
  }

  const formGroupStyle = { marginBottom: '20px' }

  const formRowStyle = { display: 'flex', gap: '16px' }

  const halfGroupStyle = { flex: 1, marginBottom: 0 }

  const labelStyle = {
    display: 'block',
    fontSize: '11px',
    fontWeight: '500' as const,
    color: t.textMuted,
    marginBottom: '6px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.06em',
  }

  const inputStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: t.surfaceElevated,
    border: `1px solid ${t.border}`,
    borderRadius: `calc(${t.radius} * 0.5)`,
    fontSize: '13px',
    color: t.text,
  }

  const pickerInputStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: t.surfaceElevated,
    border: `1px solid ${t.border}`,
    borderRadius: `calc(${t.radius} * 0.5)`,
    fontSize: '13px',
    color: t.text,
    display: 'flex',
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  }

  const textareaStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: t.surfaceElevated,
    border: `1px solid ${t.border}`,
    borderRadius: `calc(${t.radius} * 0.5)`,
    fontSize: '13px',
    color: t.text,
    minHeight: '60px',
  }

  const submitBtnStyle = {
    width: '100%',
    padding: '12px',
    backgroundColor: t.primary,
    color: t.primaryText,
    borderRadius: '9999px',
    fontWeight: '500' as const,
    fontSize: '14px',
    textAlign: 'center' as const,
    boxShadow: t.shadow,
    marginTop: '24px',
  }

  return (
    <View style={pageStyle}>
      <View style={headerStyle}>
        <Text style={titleStyle}>新增记录</Text>
      </View>

      <ScrollView style={scrollStyle} scrollY>
        {step === 'upload' && (
          <View style={uploadStepStyle}>
            <View style={{ textAlign: 'center' as const, marginBottom: '32px' }}>
              <Text style={uploadTitleStyle}>上传证书</Text>
              <Text style={uploadSubtitleStyle}>AI 将自动提取信息</Text>
            </View>

            <View style={uploadZoneStyle} onClick={handleSimulateUpload}>
              <View style={uploadIconBoxStyle}>
                <Text style={{ fontSize: '24px' }}>📷</Text>
              </View>
              <Text style={uploadHintStyle}>点击拍照或上传</Text>
            </View>

            <View style={uploadInfoStyle}>
              <Text>ℹ️</Text>
              <Text style={{ fontSize: '11px' }}>支持 JPG、PNG</Text>
            </View>
          </View>
        )}

        {step === 'scanning' && (
          <View style={scanningStepStyle}>
            <View style={scanPreviewStyle}>
              {preview && <Image src={preview} mode="aspectFill" style={scanImageStyle} />}
              <View style={scanOverlayStyle} />
              <View style={scanLineStyle} />
            </View>

            <View style={scanStatusStyle}>
              <Text style={{ fontSize: '16px' }}>⏳</Text>
              <Text style={{ fontSize: '13px', fontWeight: '500' }}>正在分析文档...</Text>
            </View>
          </View>
        )}

        {step === 'form' && (
          <View style={{ paddingBottom: '32px' }}>
            <View style={aiBannerStyle}>
              <Text style={{ fontSize: '16px' }}>✨</Text>
              <View>
                <Text style={{ fontWeight: '500', fontSize: '13px' }}>AI 自动填充</Text>
                <Text style={{ fontSize: '11px', marginTop: '4px', opacity: 0.8 }}>请核对并补充缺失的信息</Text>
              </View>
            </View>

            <View style={sectionCardStyle}>
              <View style={formGroupStyle}>
                <Text style={labelStyle}>类别</Text>
                <Picker
                  mode="selector"
                  range={categoryOptions}
                  value={categoryOptions.indexOf(category)}
                  onChange={(e) => setCategory(categoryOptions[e.detail.value] as AwardCategory)}
                >
                  <View style={pickerInputStyle}>
                    <Text style={{ fontSize: '13px', color: t.text }}>{category}</Text>
                    <Text style={{ fontSize: '10px', color: t.textMuted }}>▼</Text>
                  </View>
                </Picker>
              </View>

              <View style={formGroupStyle}>
                <Text style={labelStyle}>比赛名称 *</Text>
                <Input style={inputStyle} value={formData.competitionName} onInput={(e) => updateField('competitionName', e.detail.value)} />
              </View>

              <View style={formRowStyle}>
                <View style={[formGroupStyle, halfGroupStyle]}>
                  <Text style={labelStyle}>获奖等级 *</Text>
                  <Input style={inputStyle} value={formData.awardLevel} onInput={(e) => updateField('awardLevel', e.detail.value)} />
                </View>
                <View style={[formGroupStyle, halfGroupStyle]}>
                  <Text style={labelStyle}>日期</Text>
                  <Picker mode="date" value={formData.date} onChange={(e) => updateField('date', e.detail.value)}>
                    <View style={pickerInputStyle}>
                      <Text style={{ fontSize: '13px', color: formData.date ? t.text : t.textMuted }}>{formData.date || '选择日期'}</Text>
                      <Text style={{ fontSize: '12px' }}>📅</Text>
                    </View>
                  </Picker>
                </View>
              </View>
            </View>

            <View style={sectionCardStyle}>
              <Text style={sectionTitleStyle}>补充信息</Text>

              {category === '科创竞赛' && (
                <>
                  <View style={formGroupStyle}>
                    <Text style={labelStyle}>作品名称</Text>
                    <Input style={inputStyle} value={formData.workName} onInput={(e) => updateField('workName', e.detail.value)} />
                  </View>
                  <View style={formRowStyle}>
                    <View style={[formGroupStyle, halfGroupStyle]}>
                      <Text style={labelStyle}>队伍名称</Text>
                      <Input style={inputStyle} value={formData.teamName} onInput={(e) => updateField('teamName', e.detail.value)} />
                    </View>
                    <View style={[formGroupStyle, halfGroupStyle]}>
                      <Text style={labelStyle}>队伍人数</Text>
                      <Input style={inputStyle} type="number" value={formData.teamSize} onInput={(e) => updateField('teamSize', e.detail.value)} />
                    </View>
                  </View>
                  <View style={formGroupStyle}>
                    <Text style={labelStyle}>指导教师</Text>
                    <Input style={inputStyle} value={formData.advisor} onInput={(e) => updateField('advisor', e.detail.value)} />
                  </View>
                </>
              )}

              {category === '文化艺术' && (
                <>
                  <View style={formGroupStyle}>
                    <Text style={labelStyle}>名次</Text>
                    <Input style={inputStyle} value={formData.rank} onInput={(e) => updateField('rank', e.detail.value)} />
                  </View>
                  <View style={formGroupStyle}>
                    <Text style={labelStyle}>指导教师</Text>
                    <Input style={inputStyle} value={formData.advisor} onInput={(e) => updateField('advisor', e.detail.value)} />
                  </View>
                </>
              )}

              <View style={formGroupStyle}>
                <Text style={labelStyle}>备注</Text>
                <Textarea style={textareaStyle} value={formData.remarks} onInput={(e) => updateField('remarks', e.detail.value)} maxlength={200} />
              </View>
            </View>

            <View style={submitBtnStyle} onClick={handleSubmit}>
              <Text style={{ fontSize: '14px', fontWeight: '500' }}>保存记录</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  )
}
