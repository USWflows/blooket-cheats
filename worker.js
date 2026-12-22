
let bank = [];

self.onmessage = ({ data: m }) => {
    if (m.type === 'load') {
        bank = m.bank;
        postMessage({
            type: 'ready',
            count: bank.length
        });
    }

    if (m.type === 'search') {
        let q = m.query.toLowerCase();

        postMessage({
            type: 'results',
            items: bank
                .filter(x => x.question.toLowerCase().includes(q))
                .slice(0, 30)
                .map(x => ({
                    question: x.question,
                    answer: x.options[x.correct]
                }))
        });
    }

    if (m.type === 'answer') {
        postMessage({
            type: 'answer',
            id: m.id,
            correct: bank[m.index]?.correct
        });
    }
};
