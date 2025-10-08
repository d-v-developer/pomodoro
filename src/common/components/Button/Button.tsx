export type Props = {
    title: string
    callback?: () => void
}

export const Button = (
    {
        title,
        callback
    }: Props) => {
    return (
        <button
            onClick={callback}>
            {title}
        </button>
    )
}