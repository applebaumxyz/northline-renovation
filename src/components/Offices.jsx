import clsx from 'clsx'

function Office({ name, children, invert = false }) {
  return (
    <address
      className={clsx(
        'text-sm not-italic',
        invert ? 'text-neutral-300' : 'text-neutral-600',
      )}
    >
      <strong className={invert ? 'text-white' : 'text-neutral-950'}>
        {name}
      </strong>
      <br />
      {children}
    </address>
  )
}

export function Offices({ invert = false, ...props }) {
  return (
    <ul role="list" {...props}>
      <li>
        <Office name="Showroom" invert={invert}>
          214 Cedar Street
          <br />
          Rye, NY 10580
        </Office>
      </li>
      <li>
        <Office name="Service area" invert={invert}>
          Rye, Larchmont, Harrison,
          <br />
          Scarsdale, and nearby Westchester homes
        </Office>
      </li>
    </ul>
  )
}
