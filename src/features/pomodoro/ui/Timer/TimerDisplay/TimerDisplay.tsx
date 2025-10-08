export type Props = {
    value: string
}

export const TimerDisplay = ({ value }: Props) => {
    return (
        <div>
            {value}
        </div>
    );
};