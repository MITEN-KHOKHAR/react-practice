import ChildB from './ChildB';

export default function ChildA({count}) {
    return(<>
    <ChildB count={count} />
    </>)
}