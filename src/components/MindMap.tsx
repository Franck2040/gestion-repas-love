import React from 'react'

interface MindMapNode {
  id: string
  text: string
  x: number
  y: number
  connections: string[]
}

interface MindMapProps {
  center: string
  nodes: MindMapNode[]
}

const MindMap: React.FC<MindMapProps> = ({ center, nodes }) => {
  const svgWidth = 400
  const svgHeight = 350
  const centerX = svgWidth / 2
  const centerY = svgHeight / 2

  return (
    <div className="w-full max-w-md mx-auto">
      <svg width={svgWidth} height={svgHeight} className="overflow-visible">
        {/* Connections */}
        {nodes.map((node) =>
          node.connections.map((connectionId) => {
            const targetNode = nodes.find((n) => n.id === connectionId)
            if (!targetNode) return null

            return (
              <line
                key={`${node.id}-${connectionId}`}
                x1={node.x}
                y1={node.y}
                x2={targetNode.x}
                y2={targetNode.y}
                className="mind-map-line"
              />
            )
          })
        )}

        {/* Center Node */}
        <g>
          <circle
            cx={centerX}
            cy={centerY}
            r="40"
            className="mind-map-node"
            fill="url(#centerGradient)"
          />
          <text
            x={centerX}
            y={centerY}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-white text-sm font-semibold"
            fill="white"
          >
            {center}
          </text>
        </g>

        {/* Nodes */}
        {nodes.map((node) => (
          <g key={node.id}>
            <circle
              cx={node.x}
              cy={node.y}
              r="30"
              className="mind-map-node"
              fill="url(#nodeGradient)"
            />
            <text
              x={node.x}
              y={node.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-white text-xs font-medium"
              fill="white"
            >
              {node.text.length > 10 ? `${node.text.substring(0, 10)}...` : node.text}
            </text>
          </g>
        ))}

        {/* Gradients */}
        <defs>
          <linearGradient id="centerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

export default MindMap
