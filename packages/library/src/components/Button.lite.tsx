import { useStore } from '@builder.io/mitosis';

export default function Button(props) {
    return (
        <button
            class="universal-btn"
            css={{
                padding: '10px 20px',
                borderRadius: 'var(--radius, 8px)', // Use variables!
                backgroundColor: 'var(--primary, #000)',
                color: 'white',
                border: 'none',
                cursor: 'pointer'
            }}
        >
            {props.children}
        </button>
    );
}
