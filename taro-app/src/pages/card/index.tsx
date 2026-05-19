import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useStore } from '../../store'
import { getThemeColors } from '../../styles/themes'

import './index.scss'

export default function MemorialCard() {
  const { records } = useStore()
  const t = getThemeColors()

  const studentInfo = {
    name: '张三',
    major: '计算机科学与技术',
    className: '计科2101',
    avatar: 'https://images.unsplash.com/photo-1596247290824-e9f12b8c574f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMHN0dWR5aW5nfGVufDF8fHx8MTc3ODY3NTA2Mnww&ixlib=rb-4.1.0&q=80&w=1080'
  }

  const techCount = records.filter(r => r.category === '科创竞赛').length

  const handleDownload = () => {
    Taro.showToast({ title: '已保存到相册', icon: 'success' })
  }

  const pageStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: t.bg,
    position: 'relative' as const,
    fontFamily: t.font,
  }

  const headerStyle = {
    width: '100%',
    textAlign: 'center' as const,
    padding: '32px 24px',
  }

  const titleStyle = {
    fontSize: '20px',
    fontWeight: '600' as const,
    color: t.text,
  }

  const subtitleStyle = {
    fontSize: '13px',
    color: t.textMuted,
    marginTop: '4px',
    fontWeight: '500' as const,
  }

  const bodyStyle = {
    flex: 1,
    width: '100%',
    padding: '0 24px 48px',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center' as const,
  }

  const cardStyle = {
    width: '100%',
    maxWidth: '360px',
    backgroundColor: t.surface,
    border: `1px solid ${t.border}`,
    borderRadius: t.radius,
    boxShadow: t.shadow,
    position: 'relative' as const,
    overflow: 'hidden' as const,
  }

  const glowStyle = {
    position: 'absolute' as const,
    top: '-96px',
    left: '-96px',
    width: '192px',
    height: '192px',
    backgroundColor: t.primary,
    opacity: 0.05,
    borderRadius: '50%',
    pointerEvents: 'none' as const,
  }

  const innerStyle = {
    padding: '24px',
    position: 'relative' as const,
    zIndex: 1,
  }

  const headerRowStyle = {
    display: 'flex',
    alignItems: 'center' as const,
    marginBottom: '32px',
  }

  const avatarStyle = {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    border: `1px solid ${t.border}`,
    overflow: 'hidden' as const,
    backgroundColor: t.secondaryContainer,
    flexShrink: 0,
  }

  const infoStyle = {
    marginLeft: '16px',
  }

  const nameStyle = {
    fontSize: '18px',
    fontWeight: '600' as const,
    color: t.text,
  }

  const detailStyle = {
    fontSize: '11px',
    color: t.textMuted,
    marginTop: '2px',
  }

  const statsStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginBottom: '32px',
  }

  const statBoxStyle = {
    backgroundColor: t.surfaceElevated,
    border: `1px solid ${t.border}`,
    borderRadius: `calc(${t.radius} * 0.8)`,
    padding: '16px',
    textAlign: 'center' as const,
    boxShadow: t.shadow,
  }

  const statNumberStyle = {
    fontSize: '20px',
    fontWeight: '600' as const,
    color: t.text,
  }

  const statLabelStyle = {
    fontSize: '10px',
    color: t.textMuted,
    fontWeight: '500' as const,
    marginTop: '4px',
    textTransform: 'uppercase' as const,
  }

  const milestonesTitleStyle = {
    fontSize: '11px',
    fontWeight: '500' as const,
    color: t.textMuted,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.1em',
    marginBottom: '16px',
  }

  const timelineStyle = {
    position: 'relative' as const,
    paddingLeft: '4px',
  }

  const timelineLineStyle = {
    position: 'absolute' as const,
    left: '5px',
    top: 0,
    bottom: 0,
    width: '1px',
    backgroundColor: t.border,
  }

  const milestoneItemStyle = {
    position: 'relative' as const,
    paddingLeft: '24px',
    marginBottom: '16px',
  }

  const dotStyle = {
    position: 'absolute' as const,
    left: '3px',
    top: '6px',
    width: '6px',
    height: '6px',
    backgroundColor: t.primary,
    borderRadius: '50%',
  }

  const milestoneNameStyle = {
    fontSize: '13px',
    fontWeight: '500' as const,
    color: t.text,
  }

  const milestoneMetaStyle = {
    display: 'flex',
    alignItems: 'center' as const,
    fontSize: '10px',
    marginTop: '4px',
  }

  const footerStyle = {
    backgroundColor: t.surfaceElevated,
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    borderTop: `1px solid ${t.border}`,
    position: 'relative' as const,
    zIndex: 1,
  }

  const footerTextStyle = {
    fontSize: '9px',
    color: t.textMuted,
    textTransform: 'uppercase' as const,
  }

  const qrBoxStyle = {
    width: '32px',
    height: '32px',
    backgroundColor: t.surface,
    border: `1px solid ${t.border}`,
    borderRadius: `calc(${t.radius} * 0.3)`,
    display: 'flex',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  }

  const actionsStyle = {
    display: 'flex',
    gap: '16px',
    marginTop: '32px',
  }

  const btnPrimaryStyle = {
    display: 'flex',
    alignItems: 'center' as const,
    gap: '8px',
    padding: '10px 24px',
    borderRadius: '9999px',
    backgroundColor: t.primary,
    color: t.primaryText,
    fontSize: '14px',
    fontWeight: '500' as const,
    boxShadow: t.shadow,
  }

  const btnSecondaryStyle = {
    display: 'flex',
    alignItems: 'center' as const,
    gap: '8px',
    padding: '10px 24px',
    borderRadius: '9999px',
    backgroundColor: t.secondaryContainer,
    color: t.secondary,
    fontSize: '14px',
    fontWeight: '500' as const,
  }

  return (
    <View style={pageStyle}>
      <View style={headerStyle}>
        <Text style={titleStyle}>纪念卡</Text>
        <Text style={subtitleStyle}>你的数字化成就展示</Text>
      </View>

      <View style={bodyStyle}>
        <View style={cardStyle}>
          <View style={glowStyle} />

          <View style={innerStyle}>
            <View style={headerRowStyle}>
              <View style={avatarStyle}>
                <Image src={studentInfo.avatar} mode="aspectFill" style={{ width: '100%', height: '100%', opacity: 0.9 }} />
              </View>
              <View style={infoStyle}>
                <Text style={nameStyle}>{studentInfo.name}</Text>
                <Text style={detailStyle}>{studentInfo.major} · {studentInfo.className}</Text>
              </View>
            </View>

            <View style={statsStyle}>
              <View style={statBoxStyle}>
                <Text style={{ fontSize: '18px', marginBottom: '6px' }}>🏆</Text>
                <Text style={statNumberStyle}>{records.length}</Text>
                <Text style={statLabelStyle}>奖项总数</Text>
              </View>
              <View style={statBoxStyle}>
                <Text style={{ fontSize: '18px', marginBottom: '6px' }}>⭐</Text>
                <Text style={statNumberStyle}>{techCount}</Text>
                <Text style={statLabelStyle}>科技竞赛</Text>
              </View>
            </View>

            <View>
              <Text style={milestonesTitleStyle}>里程碑</Text>
              <View style={timelineStyle}>
                <View style={timelineLineStyle} />
                {records.slice(0, 3).map((record) => (
                  <View key={record.id} style={milestoneItemStyle}>
                    <View style={dotStyle} />
                    <View>
                      <Text style={milestoneNameStyle} numberOfLines={1}>{record.competitionName}</Text>
                      <View style={milestoneMetaStyle}>
                        <Text style={{ fontSize: '10px', color: t.textMuted }}>{record.awardLevel}</Text>
                        <Text style={{ fontSize: '10px', color: t.borderHover, margin: '0 4px' }}>·</Text>
                        <Text style={{ fontSize: '10px', color: t.textMuted }}>{record.date.substring(0, 4)}</Text>
                      </View>
                    </View>
                  </View>
                ))}
                {records.length > 3 && (
                  <Text style={{ fontSize: '11px', color: t.textMuted, marginTop: '16px', paddingLeft: '24px' }}>
                    还有 {records.length - 3} 条记录
                  </Text>
                )}
                {records.length === 0 && (
                  <Text style={{ textAlign: 'center', fontSize: '12px', color: t.textMuted, padding: '16px 0' }}>
                    暂无记录
                  </Text>
                )}
              </View>
            </View>
          </View>

          <View style={footerStyle}>
            <View>
              <Text style={footerTextStyle}>生成于 {new Date().toLocaleDateString()}</Text>
              <Text style={[footerTextStyle, { marginTop: '2px' }]}>奖项记录系统</Text>
            </View>
            <View style={qrBoxStyle}>
              <Text style={{ fontSize: '8px', color: t.textMuted }}>QR</Text>
            </View>
          </View>
        </View>

        <View style={actionsStyle}>
          <View style={btnPrimaryStyle} onClick={handleDownload}>
            <Text style={{ fontSize: '16px' }}>💾</Text>
            <Text style={{ fontSize: '14px', fontWeight: '500' }}>下载</Text>
          </View>
          <View style={btnSecondaryStyle}>
            <Text style={{ fontSize: '16px' }}>📤</Text>
            <Text style={{ fontSize: '14px', fontWeight: '500' }}>分享</Text>
          </View>
        </View>
      </View>
    </View>
  )
}
