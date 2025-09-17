"use client"

import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Card } from '@shared/ui/Card'
import { Button } from '@shared/ui/Button'
import { H2, Lead, Muted } from '@shared/ui/Typography'
import Input from '@shared/ui/Input'

type InvestmentType = {
	key: string
	label: string
	rate: number // annual rate in percent
	color: string
	strokeColor: string
}

type ChartPoint = {
	x: number
	y: number
}

const INVESTMENT_TYPES: InvestmentType[] = [
	{ key: 'fintech', label: 'Финтех', rate: 43, color: '#10B981', strokeColor: '#059669' },
	{ key: 'stocks', label: 'Акции', rate: 38, color: '#3B82F6', strokeColor: '#2563EB' },
	{ key: 'bonds', label: 'Облигации', rate: 32, color: '#8B5CF6', strokeColor: '#7C3AED' },
	{ key: 'deposits', label: 'Депозит', rate: 28, color: '#F59E0B', strokeColor: '#D97706' },
	{ key: 'savings', label: 'Вклады', rate: 24, color: '#EF4444', strokeColor: '#DC2626' },
	{ key: 'metals', label: 'Металлы', rate: 20, color: '#6B7280', strokeColor: '#4B5563' },
]

function formatCurrency(v: number) {
	return v.toLocaleString('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })
}

function calculateSeries(initial: number, months: number, monthly: number, annualPercent: number) {
	const arr: number[] = []
	const r = annualPercent / 100 / 12
	let balance = initial
	for (let m = 1; m <= months; m++) {
		balance += balance * r
		balance += monthly
		arr.push(Number(balance.toFixed(2)))
	}
	return arr
}

function createLinePath(points: ChartPoint[]) {
	if (points.length === 0) return ""
	return points.slice(1).reduce(
		(path, point) => `${path} L ${point.x} ${point.y}`,
		`M ${points[0].x} ${points[0].y}`
	)
}

export function CalculatorSection() {
	const [initial, setInitial] = useState<number>(1000)
	const [months, setMonths] = useState<number>(12)
	const [monthly, setMonthly] = useState<number>(1000)
	const [selectedTypes, setSelectedTypes] = useState<Set<string>>(new Set(['fintech', 'stocks', 'bonds']))

	// Risk profile controls the rate for "Финин"
	const RISK_OPTIONS = [
		{ key: 'safe', label: 'Без риска', rate: 28 },
		{ key: 'base', label: 'Базовая', rate: 34 },
		{ key: 'aggressive', label: 'Агрессивная', rate: 43 },
	] as const
	type RiskKey = typeof RISK_OPTIONS[number]['key']
	const [risk, setRisk] = useState<RiskKey>('aggressive')
	const riskRate = useMemo(() => RISK_OPTIONS.find(r => r.key === risk)!.rate, [risk])

	const allSeries = useMemo(() => {
		return INVESTMENT_TYPES.map(type => {
			const rate = type.key === 'fintech' ? riskRate : type.rate
			return {
				...type,
				rate: rate,
				series: calculateSeries(initial, months, monthly, rate)
			}
		})
	}, [initial, months, monthly, riskRate])

	// KPI for display
	const fininSeries = allSeries.find(s => s.key === 'fintech')
	const fininFinal = fininSeries?.series[fininSeries.series.length - 1] ?? 0
	const totalInvested = initial + monthly * months
	const fininGain = Math.max(fininFinal - totalInvested, 0)

	// Backward-compat for hidden block still referencing bestPerformer
	const bestPerformer = { rate: riskRate, series: [] as number[] }

	const defaultWidth = 1000
	const height = 400
	const padding = 60
	const chartContainerRef = useRef<HTMLDivElement>(null)
	const [chartWidth, setChartWidth] = useState<number>(defaultWidth)
	const width = Math.max(chartWidth, padding * 2 + 1)

	// Tooltip positioning (absolute, follows mouse, clamps to edges)
	const TOOLTIP_MARGIN = 8
	const DEFAULT_TOOLTIP_W = 500
	const DEFAULT_TOOLTIP_H = 140
	const tooltipRef = useRef<HTMLDivElement>(null)
	const [tooltipPos, setTooltipPos] = useState<{ left: number; top: number }>({ left: padding, top: 40 })
	const updateTooltipPosFromEvent = (e: React.MouseEvent<Element, MouseEvent>) => {
		const container = chartContainerRef.current
		if (!container) return
		const rect = container.getBoundingClientRect()
		const x = e.clientX - rect.left
		const y = e.clientY - rect.top

		const tooltipW = tooltipRef.current?.offsetWidth ?? DEFAULT_TOOLTIP_W
		const tooltipH = tooltipRef.current?.offsetHeight ?? DEFAULT_TOOLTIP_H

		const maxLeft = Math.max(TOOLTIP_MARGIN, rect.width - tooltipW - TOOLTIP_MARGIN)
		const maxTop = Math.max(TOOLTIP_MARGIN, rect.height - tooltipH - TOOLTIP_MARGIN)

		// Try to place above the cursor with a small gap; if not enough space, place below.
		const gap = 12
		const preferredTop = y - tooltipH - gap
		const top = preferredTop >= TOOLTIP_MARGIN ? Math.min(preferredTop, maxTop) : Math.min(y + gap, maxTop)

		// Prefer placing to the right of the cursor; clamp within container horizontally.
		let left = x + gap
		if (left > maxLeft) {
			left = Math.max(TOOLTIP_MARGIN, x - tooltipW - gap)
		}
		left = Math.min(Math.max(left, TOOLTIP_MARGIN), maxLeft)

		setTooltipPos({ left, top })
	}

	const maxVal = Math.max(...allSeries.map(s => Math.max(...s.series)))
	const minVal = Math.min(initial, ...allSeries.map(s => Math.min(...s.series)))
	const valueRange = Math.max(maxVal - minVal, 1)
	const maxXTicks = 12
	const safeMonths = Math.max(months, 1)
	const monthLabelStep = Math.max(1, Math.ceil(safeMonths / maxXTicks))

	const toggleType = (key: string) => {
		setSelectedTypes(prev => {
			const newSet = new Set(prev)
			if (newSet.has(key)) {
				newSet.delete(key)
			} else {
				newSet.add(key)
			}
			return newSet
		})
	}

	useEffect(() => {
		const updateWidth = (rawWidth: number) => {
			const safeWidth = Math.max(rawWidth, padding * 2 + 1)
			setChartWidth(prev => (Math.abs(prev - safeWidth) > 1 ? safeWidth : prev))
		}
		const readWidth = () => {
			const element = chartContainerRef.current
			if (!element) return
			updateWidth(element.clientWidth)
		}

		readWidth()

		const element = chartContainerRef.current
		if (!element) return

		if (typeof ResizeObserver !== 'undefined') {
			const observer = new ResizeObserver((entries) => {
				for (const entry of entries) {
					updateWidth(entry.contentRect.width)
				}
			})
			observer.observe(element)
			return () => observer.disconnect()
		}

		const handleResize = () => readWidth()
		window.addEventListener('resize', handleResize)
		return () => window.removeEventListener('resize', handleResize)
	}, [])

	useEffect(() => {
		setHoverIndex(prev => (prev !== null && prev >= months ? null : prev))
	}, [months])

	const [hoverIndex, setHoverIndex] = useState<number | null>(null);
	const [isTooltipHover, setIsTooltipHover] = useState(false);

	return (
		<section className="con-container py-12">
			<div className="text-center mb-14">
				<h2 className="text-[48px] font-semibold mb-4" style={{ lineHeight: 'normal' }}>
					Узнайте сумму предполагаемого дохода
				</h2>
			</div>

			<div className="grid grid-cols-10 gap-8 items-start">
				{/* Left column: inputs + actions */}
				<div className="col-span-2">
					<div className="space-y-6">
						<Input
							type="range-number"
							label="первоначальная сумма вложений"
							min={0}
							max={100000}
							step={1000}
							defaultValue={1000}
							value={initial}
							onChange={(e) => setInitial(Number(e.target.value || 0))}
							className="w-full mt-2 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
						/>

						<Input
							type="range-number"
							label="срок инвестирования (месяцев)"
							min={1}
							max={60}
							step={1}
							defaultValue={12}
							value={months}
							onChange={(e) => setMonths(Number(e.target.value || 0))}
							className="w-full mt-2 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
						/>
						<Input
							type="range-number"
							label="сумма ежемесячного пополнения"
							min={0}
							max={100000}
							step={1000}
							defaultValue={1000}
							value={monthly}
							onChange={(e) => setMonthly(Number(e.target.value || 0))}
							className="w-full mt-2 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
						/>

						<div className="hidden">
							<label className="block mb-2 text-sm text-gray-300 uppercase tracking-wide ">
								стратегия*
							</label>

							<div className="flex flex-col space-y-2 ">
								{[
									{ key: "fintech", label: "без риска 28%" },
									{ key: "bonds", label: "базовая 34%" },
									{ key: "stocks", label: "агрессивная 43%" }
								].map(({ key, label }) => (
									<button
										key={key}
										type="button"
										onClick={() => toggleType(key)}
										className={`h-[56px] text-left w-full px-4 py-3 rounded-xl transition border ${selectedTypes.has(key)
											? "border-green-500 bg-gray-100 font-semibold text-gray-900"
											: "border-transparent bg-gray-100 text-gray-700"
											}`}
									>
										{label}
									</button>
								))}
							</div>
						</div>

						{/* Risk profile selector */}
						<div className="mt-4">
							<label className="block mb-2 text-sm text-gray-500 uppercase tracking-wide">Профиль риска</label>
							<div className="flex flex-col space-y-2">
								{[{ key: 'safe', label: 'Без риска', rate: 28 }, { key: 'base', label: 'Базовая', rate: 34 }, { key: 'aggressive', label: 'Агрессивная', rate: 43 }].map((opt) => (
									<button
										key={opt.key}
										type="button"
										onClick={() => setRisk(opt.key as RiskKey)}
										className={`h-[48px] text-left w-full px-4 py-3 rounded-xl transition border ${risk === (opt.key as any)
											? "border-green-500 bg-white font-semibold text-gray-900"
											: "border-transparent bg-gray-100 text-gray-700 hover:bg-gray-50"}`}
									>
										{opt.label} {opt.rate}%
									</button>
								))}
							</div>
						</div>

						{/* Actions (moved inside left column) */}
						<div className="mt-6 space-y-2">
							<Button variant="green" className="w-full">
								инвестировать
							</Button>

							<Muted className="pt-[48px]">
								* Годовая доходность рассчитана на основе текущих ставок по стратегиям, исходя из срока займа в 1 год, без учета дефолтов. Реальная доходность зависит от сроков заключенных договоров займа и исполнения заемщиками обязательств по договорам займа.
							</Muted>
						</div>
					</div>
				</div>

				{/* Right column: statistics + chart */}
				<div className="col-span-8 relative">
					{/* KPI cards */}
					<div className="grid grid-cols-2 gap-4 mb-6">
						<Card className="px-[24px] py-[20px] border-none bg-gray-100">
							<div className="block mb-2 text-sm text-gray-500 uppercase tracking-wide">Итоговая сумма (Финин)</div>
							<div className="text-gray-800 text-[32px] font-semibold leading-9">
								{formatCurrency(fininFinal).replace('RUB', '₽')}
							</div>
						</Card>
						<Card className="px-[24px] py-[20px] border-none bg-gray-100">
							<div className="block mb-2 text-sm text-gray-500 uppercase tracking-wide">Прирост (к взносам)</div>
							<div className="text-gray-800 text-[32px] font-semibold leading-9">
								{formatCurrency(fininGain).replace('RUB', '₽')}
							</div>
						</Card>
					</div>
					<div className="grid grid-cols-2 gap-4 mb-6 hidden">
						<Card
							className="px-[40px] py-[24px] border-none bg-gray-100"
						>
							<div className="block mb-2 text-sm text-gray-300 uppercase tracking-wide">Лучшая доходность</div>
							<div className="text-gray-400 text-[36px] font-regular leading-9">
								{bestPerformer.rate}% годовых
							</div>
						</Card>

						<Card
							className="px-[40px] py-[24px] border-none bg-gray-100"
						>
							<div className="block mb-2 text-sm text-gray-300 uppercase tracking-wide">Лучшая доходность</div>
							<div className="text-gray-400 text-[36px] font-regular leading-9">
								{bestPerformer.rate}% годовых
							</div>
						</Card>
					</div>
					<div ref={chartContainerRef} className="relative border border-gray-200 rounded-2xl  p-[35px] w-full">
						<svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="block overflow-visible ">
													{/* Grid */}
						{[0, 1, 2, 3, 4, 5].map((i) => {
							const y = padding + ((height - padding * 2) / 5) * i;
							return (
								<g key={i}>
									<line x1={padding} x2={width - padding} y1={y} y2={y} stroke="#E5E7EB" strokeWidth="1" strokeDasharray={i === 5 ? "none" : "3 3"} />
									{i < 5 && (
										<text x={padding - 10} y={y + 4} textAnchor="end" className="text-xs fill-gray-400">
											{Math.round(maxVal - (valueRange / 5) * i).toLocaleString('ru-RU')} ₽
										</text>
									)}
								</g>
							);
						})}

						{/* Vertical grid */}
						{Array.from({ length: months + 1 }, (_, i) => {
							if (months === 0) return null;
							const x = padding + ((width - padding * 2) * i) / safeMonths;
							const isBoundary = i === 0 || i === months;
							const isEdge = i === 0 || i === months;
							return (
								<line
									key={`v-${i}`}
									x1={x}
									x2={x}
									y1={padding}
									y2={height - padding}
									stroke={isBoundary ? "#D1D5DB" : "#E5E7EB"}
									strokeWidth={isBoundary ? 1 : 1}
									strokeDasharray={isBoundary ? "none" : "3 3"}
									opacity={isEdge ? 0 : 0.7}
									pointerEvents="none"
								/>
							);
						})}

						{/* Month labels */}
						{Array.from({ length: months }, (_, i) => {
							if ((i + 1) % monthLabelStep !== 0 && i !== months - 1) {
								return null;
							}
							const x = padding + ((width - padding * 2) * (i + 1)) / safeMonths;
							return (
								<text
									key={`month-${i}`}
									x={x}
									y={height - padding + 24}
									textAnchor="middle"
									className="text-xs fill-gray-400 select-none"
								>
									{i + 1} мес.
								</text>
							);
						})}

												{/* Lines */}
						{allSeries.map((type) => {
							if (!selectedTypes.has(type.key)) return null;
							const points = type.series.map((v, i) => {
								const x = padding + ((width - padding * 2) * (i + 1)) / safeMonths;
								const y = height - padding - ((v - minVal) / valueRange) * (height - padding * 2);
								return { x, y };
							});
							const linePath = createLinePath(points);
							const activePoint = hoverIndex !== null ? points[hoverIndex] ?? null : null;

							return (
								<g key={type.key}>
									<path
										d={linePath}
										fill="none"
										stroke={type.strokeColor}
										strokeWidth="3"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									{activePoint && (
										<circle
											cx={activePoint.x}
											cy={activePoint.y}
											r="6"
											fill={type.color}
											stroke="white"
											strokeWidth="2"
										/>
									)}
								</g>
							);
						})}

						{/* Hover rectangles */}
							{Array.from({ length: months }, (_, i) => {
								const x = padding + ((width - padding * 2) * (i + 1)) / safeMonths;
								return (
									<rect
										key={i}
										x={x - (width - padding * 2) / safeMonths / 2}
										y={padding}
										width={(width - padding * 2) / safeMonths}
										height={height - padding * 2}
										fill="transparent"
										onMouseEnter={(e) => { setHoverIndex(i); updateTooltipPosFromEvent(e) }}
										onMouseMove={updateTooltipPosFromEvent}
										onMouseLeave={(e) => { if (!isTooltipHover) setHoverIndex(null) }}
									/>
								);
							})}
						</svg>

						{/* Tooltip */}
						{hoverIndex !== null && hoverIndex < months && (
							<div
								ref={tooltipRef}
								onMouseEnter={() => setIsTooltipHover(true)}
								onMouseLeave={() => { setIsTooltipHover(false); setHoverIndex(null); }}
								onMouseMoveCapture={() => setIsTooltipHover(true)}
								className="absolute bg-white rounded-2xl shadow-lg p-6 w-[500px]"
								style={{
									top: tooltipPos.top,
									left: tooltipPos.left,
								}}
							>
								<div className="text-gray-500 mb-2">{hoverIndex + 1} месяц</div>
								<div className="grid grid-cols-2 gap-2">
									{allSeries
										.filter((entry) => selectedTypes.has(entry.key))
										.map((entry) => (
											<div key={entry.key} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg">
												<div className="flex items-center space-x-2">
													<span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
													<span className="text-sm text-gray-800">{entry.label}</span>
												</div>
												<div className="text-right">
													<div className="text-xs text-gray-500">{entry.rate}% годовых</div>
													<div className="text-sm font-medium text-gray-900">{formatCurrency(entry.series[hoverIndex]).replace('RUB', '₽')}</div>
												</div>
											</div>
										))}
								</div>
							</div>
						)}
					</div>

					{/* Legend */}
					<div className="mt-6 flex flex-wrap gap-4 justify-center">
						{INVESTMENT_TYPES.map((type) => (
							<button
								key={type.key}
								onClick={() => toggleType(type.key)}
								className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-200 ${selectedTypes.has(type.key)
										? "bg-white shadow-md border-gray-300"
										: "bg-gray-50 border-gray-200 opacity-60 hover:opacity-80"
									}`}
							>
								<div className="w-3 h-3 rounded-full" style={{ backgroundColor: type.color }} />
								<span className="text-sm font-medium">{type.key === 'fintech' ? 'Финин' : type.label}</span>
								<span className="text-xs text-gray-500">{type.key === 'fintech' ? riskRate : type.rate}%</span>
							</button>
						))}
					</div>
				</div>
			</div>

			<style jsx>{`
				.slider::-webkit-slider-thumb {
					appearance: none;
					height: 20px;
					width: 20px;
					border-radius: 50%;
					background:rgb(108, 202, 0);
					cursor: pointer; 
					box-shadow: 0 2px 6px rgba(0,0,0,0.2);
				}

				.slider::-moz-range-thumb {
					height: 20px;
					width: 20px;
					border-radius: 50%;
					background: #3B82F6;
					cursor: pointer;
					border: none;
					box-shadow: 0 2px 6px rgba(0,0,0,0.2);
				}

				.investment-line {
					transition: opacity 0.3s ease;
				}
			`}</style>
		</section>
	)
}

export default CalculatorSection
