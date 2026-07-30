const test = async () => {
    try {
        // 1. mock login
        const loginRes = await fetch('http://localhost:3000/api/auth/mock-login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ role: 'tpo' })
        });
        const loginData = await loginRes.json();
        console.log("LOGIN:", loginData);

        const cookies = loginRes.headers.get('set-cookie');
        console.log("COOKIES:", cookies);

        // 2. Fetch catalog
        const getRes = await fetch('http://localhost:3000/api/catalog');
        console.log("GET CATALOG:", await getRes.json());

        // 3. Post a new course
        const postRes = await fetch('http://localhost:3000/api/catalog', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Cookie': cookies || ''
            },
            body: JSON.stringify({
                title: 'Test Course',
                provider: 'TPO',
                courseUrl: 'http://example.com',
                difficulty: 'Beginner',
                targetField: ['Full Stack'],
                tags: ['React']
            })
        });
        const postData = await postRes.json();
        console.log("POST CATALOG:", postData);

        // 4. Update the course
        if (postData.success) {
            const putRes = await fetch(`http://localhost:3000/api/catalog/${postData.data._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Cookie': cookies || ''
                },
                body: JSON.stringify({
                    title: 'Updated Test Course'
                })
            });
            console.log("PUT CATALOG:", await putRes.json());

            // 5. Delete the course
            const delRes = await fetch(`http://localhost:3000/api/catalog/${postData.data._id}`, {
                method: 'DELETE',
                headers: { 'Cookie': cookies || '' }
            });
            console.log("DELETE CATALOG:", await delRes.json());
        }
    } catch (e) {
        console.error(e);
    }
};

test();
