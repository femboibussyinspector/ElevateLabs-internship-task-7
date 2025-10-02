const fetchBtn = document.getElementById('fetch-btn');
const userContainer = document.getElementById('user-container');

const fetchUsers = async () => {
    try {
        userContainer.innerHTML = '<p>Loading users...</p>';

        const response = await fetch('https://randomuser.me/api/?results=10');

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
  
        const users = data.results;

        userContainer.innerHTML = '';

        users.forEach(user => {
            const userCard = document.createElement('div');
            userCard.className = 'user-card';

            const name = `${user.name.first} ${user.name.last}`;

            const address = `${user.location.street.number} ${user.location.street.name}, ${user.location.city}`;

            userCard.innerHTML = `
                <h2>${name}</h2>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Address:</strong> ${address}</p>
            `;

            userContainer.appendChild(userCard);
        });

    } catch (error) {
        console.error('Fetch error:', error);
        userContainer.innerHTML = `<p>Failed to fetch users. Please check your network connection and try again.</p>`;
    }
};

fetchBtn.addEventListener('click', fetchUsers);