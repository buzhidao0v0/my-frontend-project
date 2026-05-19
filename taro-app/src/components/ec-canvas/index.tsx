import { Component } from 'react'
import { Canvas } from '@tarojs/components'
import * as echarts from 'echarts-for-weixin'

interface EcCanvasProps {
  canvasId: string
  option: any
  style?: React.CSSProperties
}

interface EcCanvasState {
  isLoaded: boolean
}

export default class EcCanvas extends Component<EcCanvasProps, EcCanvasState> {
  chart: any = null
  canvasNode: any = null

  state: EcCanvasState = {
    isLoaded: false
  }

  componentDidMount() {
    // Wait for canvas to be ready
    setTimeout(() => {
      this.initChart()
    }, 100)
  }

  componentDidUpdate(prevProps: EcCanvasProps) {
    if (prevProps.option !== this.props.option && this.chart) {
      this.chart.setOption(this.props.option)
    }
  }

  componentWillUnmount() {
    if (this.chart) {
      this.chart.dispose()
      this.chart = null
    }
  }

  initChart = () => {
    const { canvasId } = this.props

    // Use Taro's createSelectorQuery to get canvas node
    const query = Taro.createSelectorQuery()
    query.select(`#${canvasId}`)
      .fields({ node: true, size: true })
      .exec((res) => {
        if (!res || !res[0]) return

        const canvas = res[0].node
        const ctx = canvas.getContext('2d')

        if (!ctx) return

        // Set canvas size
        const dpr = Taro.getSystemInfoSync().pixelRatio
        canvas.width = res[0].width * dpr
        canvas.height = res[0].height * dpr
        ctx.scale(dpr, dpr)

        // Initialize echarts
        echarts.setCanvasCreator(() => canvas)

        this.chart = echarts.init(canvas, null, {
          width: res[0].width,
          height: res[0].height
        })

        this.chart.setOption(this.props.option)
        this.setState({ isLoaded: true })
      })
  }

  render() {
    const { canvasId, style } = this.props

    return (
      <Canvas
        type="2d"
        id={canvasId}
        canvasId={canvasId}
        style={style || { width: '100%', height: '160px' }}
        onTouchStart={() => {}}
        onTouchMove={() => {}}
        onTouchEnd={() => {}}
      />
    )
  }
}
