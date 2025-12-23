import ChildC from "./ChildC"

export default function ChildB({count}) {
    return(<>
    <ChildC count={count} />
    </>)
}