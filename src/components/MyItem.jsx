import MyButton from './MyButton';

export default function MyItem({ item }) {
  return (
    <div className="text-left">
      <p>{item.title}</p>
    </div>
  )
}