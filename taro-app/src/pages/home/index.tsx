import { useState, useMemo } from 'react'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useStore, AwardCategory } from '../../store'
import { getThemeColors } from '../../styles/themes'

import './index.scss'

const CATEGORIES: AwardCategory[] = ['科创竞赛', '文化艺术', '体育竞技', '社会实践']

export default function Home() {
  const { records, deleteRecord } = useStore()
  const [activeTab, setActiveTab] = useState<AwardCategory | '全部'>('全部')
  const t = getThemeColors()

  const filteredRecords = useMemo(() => {
    return activeTab === '全部' ? records : records.filter(r => r.category === activeTab)
  }, [records, activeTab])

  const tabs = ['全部', ...CATEGORIES]

  const handleDelete = (id: string) => {
    Taro.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？',
      success: (res) => {
        if (res.confirm) {
          deleteRecord(id)
          Taro.showToast({ title: '已删除', icon: 'success' })
        }
      }
    })
  }

  const pageStyle = {
    minHeight: '100vh',
    display: 'flex' as const,
    flexDirection: 'column' as const,
    backgroundColor: t.bg,
    position: 'relative' as const,
    fontFamily: t.font,
  }

  const headerStyle = {
    padding: '56px 24px 16px',
    position: 'sticky' as const,
    top: 0,
    zIndex: 10,
    backgroundColor: t.surface,
    borderBottom: `1px solid ${t.border}`,
  }

  const titleStyle = {
    fontSize: '24px',
    fontWeight: '600' as const,
    color: t.text,
    paddingRight: '96px',
  }

  const subtitleStyle = {
    fontSize: '14px',
    color: t.textMuted,
    marginTop: '4px',
    fontWeight: '500' as const,
  }

  const tabBarStyle = {
    padding: '16px 24px 0',
    flexShrink: 0,
  }

  const tabItemStyle = (active: boolean) => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6px 16px',
    marginRight: '8px',
    borderRadius: '9999px',
    fontSize: '13px',
    fontWeight: '500' as const,
    border: `1px solid ${active ? t.primary : t.border}`,
    backgroundColor: active ? t.primary : t.surfaceElevated,
    color: active ? t.primaryText : t.textMuted,
  })

  const listStyle = {
    flex: 1,
    padding: '8px 24px 24px',
  }

  const cardStyle = {
    display: 'flex',
    height: '128px',
    marginBottom: '16px',
    borderRadius: t.radius,
    backgroundColor: t.surfaceContainerHigh,
    border: `1px solid ${t.border}`,
    overflow: 'hidden' as const,
    position: 'relative' as const,
  }

  const cardImageSectionStyle = {
    width: '33.33%',
    position: 'relative' as const,
    backgroundColor: t.surface,
    flexShrink: 0,
  }

  const cardImageStyle = {
    width: '100%',
    height: '100%',
    opacity: 0.9,
  }

  const categoryTagStyle = {
    position: 'absolute' as const,
    top: '8px',
    left: '8px',
    padding: '2px 6px',
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: `calc(${t.radius} * 0.5)`,
    border: `1px solid ${t.border}`,
    fontSize: '9px',
    color: t.text,
    fontWeight: '500' as const,
  }

  const cardContentStyle = {
    flex: 1,
    padding: '16px',
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'space-between' as const,
    minWidth: 0,
  }

  const cardTitleStyle = {
    fontSize: '14px',
    fontWeight: '600' as const,
    color: t.text,
  }

  const cardSubtitleStyle = {
    fontSize: '12px',
    color: t.textMuted,
    fontWeight: '500' as const,
    marginTop: '4px',
  }

  const cardDateStyle = {
    fontSize: '11px',
    color: t.textMuted,
    marginTop: '8px',
  }

  const deleteBtnStyle = {
    padding: '6px',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: `calc(${t.radius} * 0.5)`,
    border: `1px solid ${t.border}`,
  }

  const emptyStyle = {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    height: '192px',
    color: t.textMuted,
  }

  return (
    <View style={pageStyle}>
      <View style={headerStyle}>
        <Text style={titleStyle}>记录</Text>
        <Text style={subtitleStyle}>你的成就与成长</Text>
      </View>

      <ScrollView style={tabBarStyle} scrollX showScrollbar={false}>
        {tabs.map(tab => (
          <View
            key={tab}
            style={tabItemStyle(activeTab === tab)}
            onClick={() => setActiveTab(tab as any)}
          >
            <Text style={{ fontSize: '13px', fontWeight: '500' }}>{tab}</Text>
          </View>
        ))}
      </ScrollView>

      <ScrollView style={listStyle} scrollY>
        {filteredRecords.length === 0 ? (
          <View style={emptyStyle}>
            <Text style={{ fontSize: '48px', marginBottom: '16px' }}>🏆</Text>
            <Text style={{ fontSize: '14px' }}>暂无记录</Text>
          </View>
        ) : (
          filteredRecords.map(record => (
            <View key={record.id} style={cardStyle}>
              <View style={cardImageSectionStyle}>
                <Image src={record.image} mode="aspectFill" style={cardImageStyle} />
                <View style={categoryTagStyle}>
                  <Text style={{ fontSize: '9px', color: t.text }}>{record.category}</Text>
                </View>
              </View>
              <View style={cardContentStyle}>
                <View>
                  <Text style={cardTitleStyle} numberOfLines={1}>{record.competitionName}</Text>
                  <Text style={cardSubtitleStyle}>{record.awardLevel}</Text>
                </View>
                <Text style={cardDateStyle}>📅 {record.date}</Text>
              </View>
              <View style={{ position: 'absolute', top: '12px', right: '12px' }}>
                <View style={deleteBtnStyle} onClick={() => handleDelete(record.id)}>
                  <Text style={{ fontSize: '14px' }}>🗑️</Text>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  )
}
