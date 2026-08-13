import ExpandIntro from './ExpandIntro'
import StackCard from './StackCard'

export default function Showcase({ properties = [], groups = [], heroProperties = [] }) {
  const heroSource = heroProperties.length === 3 ? heroProperties : properties

  if (heroSource.length < 3 || groups.length === 0) return null

  const [left, center, right] = heroSource
  const centerGroup = groups.find((g) => g.type === center.propertyType) ?? groups[0]
  const stackGroups = groups.filter((g) => g.type !== centerGroup.type)
  const total = 1 + stackGroups.length

  return (
    <section className="relative">
      <ExpandIntro
        left={left}
        center={center}
        right={right}
        centerGroup={centerGroup}
        index={1}
        total={total}
      />
      {stackGroups.length > 0 ? (
        <div className="relative">
          {stackGroups.map((group, i) => (
            <StackCard key={group.type} group={group} index={i + 2} total={total} />
          ))}
        </div>
      ) : null}
    </section>
  )
}
