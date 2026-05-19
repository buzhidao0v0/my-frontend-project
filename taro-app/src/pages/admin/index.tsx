import { useState, useMemo, useCallback } from 'react'
import { View, Text, ScrollView, Input } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useStore } from '../../store'
import { getThemeColors } from '../../styles/themes'
import { useRole } from '../../store/auth'
import { exportCsv, exportCsvByDimension, getGroupStats } from '../../utils/csvExport'

import './index.scss'

type ChartTab = 'category' | 'major' | 'time' | 'class'
type SortField = 'date' | 'competitionName' | 'category' | 'studentName' | 'major' | 'className'
type SortDir = 'asc' | 'desc'

interface ChartData {
  name: string
  value: number
  color: string
}

const CHART_COLORS = [
  'rgba(255,255,255,0.95)',
  'rgba(255,255,255,0.75)',
  'rgba(255,255,255,0.55)',
  'rgba(255,255,255,0.40)',
  'rgba(255,255,255,0.30)',
  'rgba(255,255,255,0.22)',
  'rgba(255,255,255,0.16)',
  'rgba(255,255,255,0.12)',
]

function getChartData(records: any[], key: string): ChartData[] {
  const map: Record<string, number> = {}
  records.forEach((r: any) => {
    const k = String(r[key] || '未分类')
    map[k] = (map[k] || 0) + 1
  })
  return Object.entries(map)
    .map(([name, value], i) => ({ name, value, color: CHART_COLORS[i % CHART_COLORS.length] }))
    .sort((a, b) => b.value - a.value)
}

function getTimeChartData(records: any[]): ChartData[] {
  const map: Record<string, number> = {}
  records.forEach((r: any) => {
    const month = r.date.slice(0, 7)
    map[month] = (map[month] || 0) + 1
  })
  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, value], i) => ({ name, value, color: CHART_COLORS[i % CHART_COLORS.length] }))
}

export default function Admin() {
  const { records } = useStore()
  const t = getThemeColors()
  const { role, user, setRole } = useRole()

  const [chartTab, setChartTab] = useState<ChartTab>('category')
  const [searchText, setSearchText] = useState('')
  const [filterCategory, setFilterCategory] = useState<string>('全部')
  const [filterMajor, setFilterMajor] = useState<string>('全部')
  const [filterClass, setFilterClass] = useState<string>('全部')
  const [sortField, setSortField] = useState<SortField>('date')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const categories = ['科创竞赛', '文化艺术', '体育竞技', '社会实践'] as const
  const groupStats = useMemo(() => getGroupStats(records), [records])

  const allMajors = useMemo(() => {
    const set = new Set(records.map(r => r.major).filter(Boolean))
    return Array.from(set).sort()
  }, [records])

  const allClasses = useMemo(() => {
    const set = new Set(records.map(r => r.className).filter(Boolean))
    return Array.from(set).sort()
  }, [records])

  const filteredRecords = useMemo(() => {
    let result = [...records]
    if (searchText) {
      const q = searchText.toLowerCase()
      result = result.filter(r =>
        r.competitionName.toLowerCase().includes(q) ||
        r.studentName.toLowerCase().includes(q)
      )
    }
    if (filterCategory !== '全部') {
      result = result.filter(r => r.category === filterCategory)
    }
    if (filterMajor !== '全部') {
      result = result.filter(r => r.major === filterMajor)
    }
    if (filterClass !== '全部') {
      result = result.filter(r => r.className === filterClass)
    }
    result.sort((a, b) => {
      const aVal = String(a[sortField] || '')
      const bVal = String(b[sortField] || '')
      return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
    })
    return result
  }, [records, searchText, filterCategory, filterMajor, filterClass, sortField, sortDir])

  const chartData = useMemo((): ChartData[] => {
    switch (chartTab) {
      case 'category': return getChartData(filteredRecords, 'category')
      case 'major': return getChartData(filteredRecords, 'major')
      case 'time': return getTimeChartData(filteredRecords)
      case 'class': return getChartData(filteredRecords, 'className')
    }
  }, [chartTab, filteredRecords])

  const maxChartValue = useMemo(() => Math.max(...chartData.map(d => d.value), 1), [chartData])

  const handleSort = useCallback((field: SortField) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }, [sortField])

  const handleExportAll = useCallback(() => {
    exportCsv(filteredRecords, 'awards_all')
  }, [filteredRecords])

  const handleExportByMajor = useCallback(() => {
    exportCsvByDimension(filteredRecords, 'major', 'awards')
  }, [filteredRecords])

  const handleExportByCategory = useCallback(() => {
    exportCsvByDimension(filteredRecords, 'category', 'awards')
  }, [filteredRecords])

  const pillStyle = (active: boolean) => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6px 14px',
    marginRight: '8px',
    marginBottom: '8px',
    borderRadius: '9999px',
    fontSize: '12px',
    fontWeight: '500' as const,
    border: `1px solid ${active ? t.primary : t.border}`,
    backgroundColor: active ? t.primary : t.surfaceElevated,
    color: active ? t.primaryText : t.textMuted,
  })

  const cardBaseStyle = {
    backgroundColor: t.surfaceContainerHigh,
    border: `1px solid ${t.border}`,
    borderRadius: t.radius,
  }

  // ─── CSS Bar Chart ───
  const renderBarChart = (data: ChartData[]) => (
    <View style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '8px 0' }}>
      {data.map((item, i) => (
        <View key={i}>
          <View style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <Text style={{ fontSize: '11px', color: t.textMuted, fontWeight: '500' }} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={{ fontSize: '11px', color: t.text, fontWeight: '600' }}>{item.value}</Text>
          </View>
          <View style={{
            width: '100%',
            height: '24px',
            backgroundColor: t.surfaceElevated,
            borderRadius: '4px',
            overflow: 'hidden',
          }}>
            <View style={{
              width: `${(item.value / maxChartValue) * 100}%`,
              height: '100%',
              backgroundColor: item.color,
              borderRadius: '4px',
              minWidth: '2px',
            }} />
          </View>
        </View>
      ))}
      {data.length === 0 && (
        <View style={{ padding: '24px 0', textAlign: 'center' }}>
          <Text style={{ fontSize: '12px', color: t.textMuted }}>暂无数据</Text>
        </View>
      )}
    </View>
  )

  // ─── CSS Donut Chart ───
  const renderDonutChart = (data: ChartData[]) => {
    const total = data.reduce((sum, d) => sum + d.value, 0)
    if (total === 0) {
      return (
        <View style={{ padding: '24px 0', textAlign: 'center' }}>
          <Text style={{ fontSize: '12px', color: t.textMuted }}>暂无数据</Text>
        </View>
      )
    }

    let cumulative = 0
    const gradientParts: string[] = []
    data.forEach((item) => {
      const start = cumulative
      cumulative += (item.value / total) * 360
      gradientParts.push(`${item.color} ${start}deg ${cumulative}deg`)
    })

    return (
      <View style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '8px 0' }}>
        <View style={{
          width: '140px',
          height: '140px',
          borderRadius: '50%',
          background: `conic-gradient(${gradientParts.join(', ')})`,
          position: 'relative',
          flexShrink: 0,
        }}>
          <View style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '70px',
            height: '70px',
            borderRadius: '50%',
            backgroundColor: t.surfaceContainerHigh,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Text style={{ fontSize: '18px', fontWeight: '700', color: t.text }}>{total}</Text>
            <Text style={{ fontSize: '9px', color: t.textMuted, fontWeight: '500' }}>总计</Text>
          </View>
        </View>
        <View style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {data.map((item, i) => (
            <View key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <View style={{
                width: '8px',
                height: '8px',
                borderRadius: '2px',
                backgroundColor: item.color,
                flexShrink: 0,
              }} />
              <Text style={{ fontSize: '10px', color: t.textMuted, fontWeight: '500', flex: 1 }} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={{ fontSize: '10px', color: t.text, fontWeight: '600' }}>{item.value}</Text>
            </View>
          ))}
        </View>
      </View>
    )
  }

  // ─── CSS Trend Chart ───
  const renderTrendChart = (data: ChartData[]) => {
    if (data.length === 0) {
      return (
        <View style={{ padding: '24px 0', textAlign: 'center' }}>
          <Text style={{ fontSize: '12px', color: t.textMuted }}>暂无数据</Text>
        </View>
      )
    }

    const maxVal = Math.max(...data.map(d => d.value), 1)

    return (
      <View style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {data.map((item, i) => (
          <View key={i}>
            <View style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <Text style={{ fontSize: '11px', color: t.textMuted, fontWeight: '500' }}>{item.name}</Text>
              <Text style={{ fontSize: '11px', color: t.text, fontWeight: '600' }}>{item.value}</Text>
            </View>
            <View style={{
              width: '100%',
              height: '20px',
              backgroundColor: t.surfaceElevated,
              borderRadius: '4px',
              overflow: 'hidden',
            }}>
              <View style={{
                width: `${(item.value / maxVal) * 100}%`,
                height: '100%',
                backgroundColor: item.color,
                borderRadius: '4px',
                minWidth: '2px',
              }} />
            </View>
          </View>
        ))}
      </View>
    )
  }

  const renderChart = () => {
    switch (chartTab) {
      case 'category': return renderBarChart(chartData)
      case 'major': return renderDonutChart(chartData)
      case 'time': return renderTrendChart(chartData)
      case 'class': return renderBarChart(chartData)
    }
  }

  // ─── Role Toggle ───
  const renderRoleToggle = () => (
    <View style={{
      display: 'flex',
      justifyContent: 'center',
      padding: '16px 24px',
      gap: '8px',
    }}>
      {(['student', 'admin'] as const).map(r => (
        <View
          key={r}
          onClick={() => setRole(r)}
          style={{
            padding: '8px 24px',
            borderRadius: '9999px',
            fontSize: '13px',
            fontWeight: '600',
            border: `1px solid ${role === r ? t.primary : t.border}`,
            backgroundColor: role === r ? t.primary : 'transparent',
            color: role === r ? t.primaryText : t.textMuted,
            cursor: 'pointer',
          }}
        >
          <Text style={{ fontSize: '13px', fontWeight: '600' }}>
            {r === 'student' ? '学生' : '管理'}
          </Text>
        </View>
      ))}
    </View>
  )

  // ─── Student View ───
  const renderStudentView = () => {
    const myRecords = records.filter(r => r.studentName === user.name)
    const myCategories = new Set(myRecords.map(r => r.category))
    const latestRecord = myRecords.length > 0
      ? myRecords.sort((a, b) => b.date.localeCompare(a.date))[0]
      : null

    return (
      <ScrollView style={{ flex: 1 }} scrollY>
        <View style={{ padding: '0 24px 24px' }}>
          {/* Profile Card */}
          <View style={{
            ...cardBaseStyle,
            padding: '24px',
            marginBottom: '16px',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <View style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: t.primaryContainer,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '16px',
              flexShrink: 0,
            }}>
              <Text style={{ fontSize: '24px' }}>👤</Text>
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={{ fontSize: '18px', fontWeight: '600', color: t.text }}>
                {user.name}
              </Text>
              <Text style={{ fontSize: '12px', color: t.textMuted, marginTop: '4px', fontWeight: '500' }}>
                {user.id} · {user.major}
              </Text>
              <Text style={{ fontSize: '12px', color: t.textMuted, marginTop: '2px', fontWeight: '500' }}>
                {user.className}
              </Text>
            </View>
          </View>

          {/* Stats Row */}
          <View style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '12px',
            marginBottom: '16px',
          }}>
            <View style={{ ...cardBaseStyle, padding: '16px', textAlign: 'center' }}>
              <Text style={{ fontSize: '24px', fontWeight: '700', color: t.text }}>
                {myRecords.length}
              </Text>
              <Text style={{ fontSize: '11px', color: t.textMuted, marginTop: '4px', fontWeight: '500' }}>
                获奖总数
              </Text>
            </View>
            <View style={{ ...cardBaseStyle, padding: '16px', textAlign: 'center' }}>
              <Text style={{ fontSize: '24px', fontWeight: '700', color: t.text }}>
                {myCategories.size}
              </Text>
              <Text style={{ fontSize: '11px', color: t.textMuted, marginTop: '4px', fontWeight: '500' }}>
                类别数
              </Text>
            </View>
            <View style={{ ...cardBaseStyle, padding: '16px', textAlign: 'center' }}>
              <Text style={{ fontSize: '14px', fontWeight: '700', color: t.text }}>
                {latestRecord ? latestRecord.date : '—'}
              </Text>
              <Text style={{ fontSize: '11px', color: t.textMuted, marginTop: '4px', fontWeight: '500' }}>
                最近获奖
              </Text>
            </View>
          </View>

          {/* Menu List */}
          {[
            { icon: '🏆', label: '获奖记录', desc: `${myRecords.length} 条记录` },
            { icon: '⚙️', label: '设置', desc: '主题与偏好' },
            { icon: '🔐', label: '账号', desc: '个人信息管理' },
            { icon: '💬', label: '帮助反馈', desc: '问题与建议' },
          ].map((item, idx) => (
            <View
              key={idx}
              style={{
                ...cardBaseStyle,
                padding: '16px 20px',
                marginBottom: '12px',
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
              }}
              onClick={() => Taro.showToast({ title: item.label, icon: 'none' })}
            >
              <Text style={{ fontSize: '20px', marginRight: '16px' }}>{item.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: '14px', fontWeight: '600', color: t.text }}>
                  {item.label}
                </Text>
                <Text style={{ fontSize: '11px', color: t.textMuted, marginTop: '2px', fontWeight: '500' }}>
                  {item.desc}
                </Text>
              </View>
              <Text style={{ fontSize: '16px', color: t.textMuted }}>›</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    )
  }

  // ─── Admin View ───
  const renderAdminView = () => {
    const chartTabs: { key: ChartTab; label: string }[] = [
      { key: 'category', label: '按类别' },
      { key: 'major', label: '按专业' },
      { key: 'time', label: '按时间' },
      { key: 'class', label: '按班级' },
    ]

    return (
      <ScrollView style={{ flex: 1 }} scrollY>
        <View style={{ padding: '0 24px 24px' }}>
          {/* Stats Cards */}
          <View style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            marginBottom: '16px',
          }}>
            {[
              { label: '奖项总数', value: groupStats.totalRecords },
              { label: '学生数', value: groupStats.studentCount },
              { label: '专业数', value: groupStats.majorCount },
              { label: '竞赛数', value: groupStats.competitionCount },
            ].map((s, i) => (
              <View key={i} style={{ ...cardBaseStyle, padding: '20px', textAlign: 'center' as const }}>
                <Text style={{ fontSize: '28px', fontWeight: '700' as const, color: t.text }}>
                  {s.value}
                </Text>
                <Text style={{ fontSize: '11px', color: t.textMuted, marginTop: '4px', fontWeight: '500' as const, textTransform: 'uppercase' as const }}>
                  {s.label}
                </Text>
              </View>
            ))}
          </View>

          {/* Chart Section */}
          <View style={{ ...cardBaseStyle, padding: '20px', marginBottom: '16px' }}>
            <Text style={{ fontSize: '14px', fontWeight: '600', color: t.text, marginBottom: '12px' }}>
              数据可视化
            </Text>
            <View style={{ display: 'flex', flexWrap: 'wrap', marginBottom: '12px' }}>
              {chartTabs.map(tab => (
                <View
                  key={tab.key}
                  onClick={() => setChartTab(tab.key)}
                  style={pillStyle(chartTab === tab.key)}
                >
                  <Text style={{ fontSize: '12px', fontWeight: '500' }}>{tab.label}</Text>
                </View>
              ))}
            </View>
            <View style={{ width: '100%', minHeight: '180px' }}>
              {renderChart()}
            </View>
          </View>

          {/* Search Bar */}
          <View style={{
            ...cardBaseStyle,
            padding: '12px 16px',
            marginBottom: '12px',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <Text style={{ fontSize: '14px', marginRight: '8px', color: t.textMuted }}>🔍</Text>
            <Input
              type="text"
              placeholder="搜索竞赛名称或学生姓名"
              placeholderStyle={{ color: t.textMuted, fontSize: '13px' }}
              value={searchText}
              onInput={(e) => setSearchText(e.detail.value)}
              style={{
                flex: 1,
                fontSize: '13px',
                color: t.text,
                backgroundColor: 'transparent',
                border: 'none',
                outline: 'none',
              }}
            />
            {searchText && (
              <View onClick={() => setSearchText('')} style={{ padding: '4px' }}>
                <Text style={{ fontSize: '14px', color: t.textMuted }}>✕</Text>
              </View>
            )}
          </View>

          {/* Filter Pills */}
          <View style={{ marginBottom: '12px' }}>
            <Text style={{ fontSize: '11px', color: t.textMuted, fontWeight: '500', marginBottom: '8px', textTransform: 'uppercase' as const }}>
              类别
            </Text>
            <View style={{ display: 'flex', flexWrap: 'wrap' }}>
              {['全部', ...categories].map(c => (
                <View key={c} onClick={() => setFilterCategory(c)} style={pillStyle(filterCategory === c)}>
                  <Text style={{ fontSize: '12px', fontWeight: '500' }}>{c}</Text>
                </View>
              ))}
            </View>
          </View>

          {allMajors.length > 0 && (
            <View style={{ marginBottom: '12px' }}>
              <Text style={{ fontSize: '11px', color: t.textMuted, fontWeight: '500', marginBottom: '8px', textTransform: 'uppercase' as const }}>
                专业
              </Text>
              <View style={{ display: 'flex', flexWrap: 'wrap' }}>
                {['全部', ...allMajors].map(m => (
                  <View key={m} onClick={() => setFilterMajor(m)} style={pillStyle(filterMajor === m)}>
                    <Text style={{ fontSize: '12px', fontWeight: '500' }}>{m}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {allClasses.length > 0 && (
            <View style={{ marginBottom: '12px' }}>
              <Text style={{ fontSize: '11px', color: t.textMuted, fontWeight: '500', marginBottom: '8px', textTransform: 'uppercase' as const }}>
                班级
              </Text>
              <View style={{ display: 'flex', flexWrap: 'wrap' }}>
                {['全部', ...allClasses].map(c => (
                  <View key={c} onClick={() => setFilterClass(c)} style={pillStyle(filterClass === c)}>
                    <Text style={{ fontSize: '12px', fontWeight: '500' }}>{c}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Export Bar */}
          <View style={{
            display: 'flex',
            flexDirection: 'row',
            gap: '8px',
            marginBottom: '16px',
            flexWrap: 'wrap',
          }}>
            {[
              { label: '导出全部', handler: handleExportAll },
              { label: '按专业', handler: handleExportByMajor },
              { label: '按类别', handler: handleExportByCategory },
            ].map((btn, i) => (
              <View
                key={i}
                onClick={btn.handler}
                style={{
                  padding: '8px 16px',
                  borderRadius: t.radius,
                  backgroundColor: t.surfaceContainerHigh,
                  border: `1px solid ${t.border}`,
                  flex: 1,
                  textAlign: 'center' as const,
                }}
              >
                <Text style={{ fontSize: '12px', fontWeight: '600', color: t.text }}>
                  {btn.label}
                </Text>
              </View>
            ))}
          </View>

          {/* Data Table */}
          <View style={{ ...cardBaseStyle, padding: '16px', marginBottom: '16px' }}>
            <Text style={{ fontSize: '14px', fontWeight: '600', color: t.text, marginBottom: '12px' }}>
              数据明细 ({filteredRecords.length}条)
            </Text>

            {/* Table Header */}
            <View style={{
              display: 'flex',
              padding: '8px 0',
              borderBottom: `1px solid ${t.border}`,
            }}>
              {([
                { field: 'date' as SortField, label: '日期', flex: 1.2 },
                { field: 'competitionName' as SortField, label: '竞赛名称', flex: 2 },
                { field: 'category' as SortField, label: '类别', flex: 1 },
                { field: 'studentName' as SortField, label: '姓名', flex: 1 },
              ]).map(col => (
                <View
                  key={col.field}
                  onClick={() => handleSort(col.field)}
                  style={{ flex: col.flex, display: 'flex', flexDirection: 'row', alignItems: 'center' }}
                >
                  <Text style={{ fontSize: '11px', fontWeight: '600', color: t.textMuted, textTransform: 'uppercase' as const }}>
                    {col.label}
                  </Text>
                  {sortField === col.field && (
                    <Text style={{ fontSize: '10px', color: t.primary, marginLeft: '2px' }}>
                      {sortDir === 'asc' ? '↑' : '↓'}
                    </Text>
                  )}
                </View>
              ))}
            </View>

            {/* Table Body */}
            {filteredRecords.length === 0 ? (
              <View style={{ padding: '32px 0', textAlign: 'center' as const }}>
                <Text style={{ fontSize: '13px', color: t.textMuted }}>暂无数据</Text>
              </View>
            ) : (
              filteredRecords.map(record => (
                <View key={record.id}>
                  <View
                    onClick={() => setExpandedId(expandedId === record.id ? null : record.id)}
                    style={{
                      display: 'flex',
                      padding: '10px 0',
                      borderBottom: `1px solid ${t.border}`,
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ flex: 1.2, fontSize: '11px', color: t.textMuted, fontWeight: '500' }}>
                      {record.date}
                    </Text>
                    <Text style={{ flex: 2, fontSize: '12px', color: t.text, fontWeight: '500' }} numberOfLines={1}>
                      {record.competitionName}
                    </Text>
                    <Text style={{ flex: 1, fontSize: '11px', color: t.textMuted, fontWeight: '500' }} numberOfLines={1}>
                      {record.category}
                    </Text>
                    <Text style={{ flex: 1, fontSize: '12px', color: t.text, fontWeight: '500' }} numberOfLines={1}>
                      {record.studentName}
                    </Text>
                  </View>
                  {expandedId === record.id && (
                    <View style={{
                      padding: '12px',
                      backgroundColor: t.surfaceElevated,
                      borderRadius: '4px',
                      marginBottom: '8px',
                    }}>
                      {[
                        ['获奖等级', record.awardLevel],
                        ['专业', record.major],
                        ['班级', record.className],
                        ['作品名称', record.workName],
                        ['队伍', record.teamName],
                        ['指导教师', record.advisor],
                        ['级别', record.level],
                        ['备注', record.remarks],
                      ].filter(([, v]) => v).map(([label, val]) => (
                        <View key={label} style={{ display: 'flex', marginBottom: '4px' }}>
                          <Text style={{ fontSize: '11px', color: t.textMuted, fontWeight: '500', width: '72px', flexShrink: 0 }}>
                            {label}
                          </Text>
                          <Text style={{ fontSize: '12px', color: t.text, fontWeight: '500', flex: 1 }}>
                            {String(val)}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              ))
            )}
          </View>
        </View>
      </ScrollView>
    )
  }

  // ─── Main Render ───
  return (
    <View style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: t.bg,
      fontFamily: t.font,
    }}>
      {/* Header */}
      <View style={{
        padding: '56px 24px 12px',
        position: 'sticky' as const,
        top: 0,
        zIndex: 10,
        backgroundColor: t.surface,
        borderBottom: `1px solid ${t.border}`,
      }}>
        <Text style={{ fontSize: '24px', fontWeight: '600' as const, color: t.text }}>
          {role === 'student' ? '我的' : '数据面板'}
        </Text>
        <Text style={{ fontSize: '14px', color: t.textMuted, marginTop: '4px', fontWeight: '500' as const }}>
          {role === 'student' ? user.name : `${user.name} · ${user.title || '管理员'}`}
        </Text>
      </View>

      {renderRoleToggle()}

      {role === 'student' ? renderStudentView() : renderAdminView()}
    </View>
  )
}