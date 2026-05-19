import Taro from '@tarojs/taro'
import { AwardRecord } from '../store'

const CSV_HEADERS = [
  'ID', '类别', '竞赛名称', '获奖等级', '日期',
  '学号', '姓名', '专业', '班级',
  '作品名称', '队伍名称', '队伍人数', '指导教师', '级别', '备注'
]

function escapeCsvField(val: string | number | undefined): string {
  if (val === undefined || val === null) return ''
  const s = String(val)
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`
  }
  return s
}

function recordToRow(r: AwardRecord): string {
  return [
    r.id, r.category, r.competitionName, r.awardLevel, r.date,
    r.studentId, r.studentName, r.major, r.className,
    r.workName, r.teamName, r.teamSize, r.advisor, r.level, r.remarks
  ].map(escapeCsvField).join(',')
}

function buildCsvContent(records: AwardRecord[]): string {
  const BOM = '\uFEFF'
  const headerLine = CSV_HEADERS.join(',')
  const rows = records.map(recordToRow)
  return BOM + [headerLine, ...rows].join('\r\n')
}

export function exportCsv(records: AwardRecord[], filename: string) {
  if (records.length === 0) {
    Taro.showToast({ title: '暂无数据可导出', icon: 'none' })
    return
  }
  const csvContent = buildCsvContent(records)
  const fs = Taro.getFileSystemManager()
  const filePath = `${Taro.env.USER_DATA_PATH || '/tmp'}/${filename}.csv`

  fs.writeFile({
    filePath,
    data: csvContent,
    encoding: 'utf8',
    success: () => {
      Taro.openDocument({
        filePath,
        fileType: 'csv',
        success: () => {
          Taro.showToast({ title: '导出成功', icon: 'success' })
        },
        fail: () => {
          Taro.showToast({ title: '已保存，无法打开', icon: 'none' })
        }
      })
    },
    fail: () => {
      // Fallback: copy to clipboard via setClipboardData
      Taro.setClipboardData({ data: csvContent })
      Taro.showToast({ title: '已复制到剪贴板', icon: 'none' })
    }
  })
}

type GroupDimension = 'major' | 'category' | 'className'

export function exportCsvByDimension(
  records: AwardRecord[],
  dimension: GroupDimension,
  filename: string
) {
  if (records.length === 0) {
    Taro.showToast({ title: '暂无数据可导出', icon: 'none' })
    return
  }

  const groups: Record<string, AwardRecord[]> = {}
  records.forEach(r => {
    const key = r[dimension] || '未分类'
    if (!groups[key]) groups[key] = []
    groups[key].push(r)
  })

  const BOM = '\uFEFF'
  const headerLine = CSV_HEADERS.join(',')
  const sections = Object.keys(groups).sort().map(key => {
    const sectionHeader = `\r\n【${key}】(${groups[key].length}条)\r\n`
    const rows = groups[key].map(recordToRow)
    return sectionHeader + [headerLine, ...rows].join('\r\n')
  })

  const csvContent = BOM + sections.join('\r\n')
  const fs = Taro.getFileSystemManager()
  const filePath = `${Taro.env.USER_DATA_PATH || '/tmp'}/${filename}_by_${dimension}.csv`

  fs.writeFile({
    filePath,
    data: csvContent,
    encoding: 'utf8',
    success: () => {
      Taro.openDocument({ filePath, fileType: 'csv' })
      Taro.showToast({ title: '导出成功', icon: 'success' })
    },
    fail: () => {
      Taro.setClipboardData({ data: csvContent })
      Taro.showToast({ title: '已复制到剪贴板', icon: 'none' })
    }
  })
}

export function getGroupStats(records: AwardRecord[]) {
  const uniqueStudents = new Set(records.map(r => r.studentId))
  const uniqueMajors = new Set(records.map(r => r.major))
  const uniqueClasses = new Set(records.map(r => r.className))
  const uniqueCompetitions = new Set(records.map(r => r.competitionName))

  return {
    totalRecords: records.length,
    studentCount: uniqueStudents.size,
    majorCount: uniqueMajors.size,
    classCount: uniqueClasses.size,
    competitionCount: uniqueCompetitions.size,
  }
}
