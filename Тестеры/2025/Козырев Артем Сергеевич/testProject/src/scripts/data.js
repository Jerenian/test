const courses = [
    {id: '0', name: 'The Ultimate Google Ads Training Course', course_id: '0', price: '100', img:'googleADS', owner:'Jerome Bell' },
    {id: '1', name: 'Prduct Management Fundamentals', course_id: '1', price: '480', img:'ProductManage', owner:'Marvin McKinney' },
    {id: '2', name: 'HR  Management and Analytics', course_id: '2', price: '200', img:'HR', owner:'by Leslie Alexander Li' },
    {id: '3', name: 'Brand Management & PR Communications', course_id: '0', price: '530', img:'brandManage', owner:'by Kristin Watson' },
    {id: '4', name: 'Graphic Design Basic', course_id: '3', price: '500', img:'GraphicDesign', owner:'by Guy Hawkins' },
    {id: '5', name: 'Business Development Management', course_id: '1', price: '400', img:'BusinessDev', owner:'by Dianne Russell' },
    {id: '6', name: 'Highload Software Architecture', course_id: '4', price: '600', img:'HighloadSoft', owner:'by Brooklyn Simmons' },
    {id: '7', name: 'Human Resources – Selection and Recruitment', course_id: '2', price: '150', img:'HumanRes', owner:'by Kathryn Murphy' },
    {id: '8', name: 'User Experience. Human-centered Design', course_id: '3', price: '240', img:'UE', owner:'by Cody Fisher' },
];

const names = [
    {id: "0", name: 'Marketing', color: '#03CEA4' },
    {id: "1", name: 'Management', color: '#5A87FC' },
    {id: "2", name: 'HR & Recruting', color: '#F89828' },
    {id: "3", name: 'Design', color: '#F52F6E' },
    {id: "4", name: 'Development', color: '#7772F1' }
];

const nav = document.querySelector('.row__links');
const content = document.querySelector('.content');
const searchInput = document.querySelector('input')

let currentFilter = 'All';
let currentSearch = '';


const createNav = () => {
    names.forEach((item) => {
        const btn = document.createElement('button');
        btn.setAttribute('class', `category__btn`);
        const count = courses.filter(course => course.course_id === item.id).length;
        const countEl = document.createElement('span')
        countEl.textContent = count
        countEl.setAttribute('class', 'category__count')
        btn.dataset.category = item.name;
        btn.textContent = item.name;
        btn.appendChild(countEl)
        nav.appendChild(btn);
    });
};

const getFilteredCourses = () => {
    let filtered = courses;
    
    if (currentFilter !== 'All') {
        const category = names.find(item => item.name === currentFilter);
        if (category) {
            filtered = filtered.filter(item => item.course_id === category.id);
        }
    }
    
    if (currentSearch.trim() !== '') {
        const searchTerm = currentSearch.toLowerCase();
        filtered = filtered.filter(item => 
            item.name.toLowerCase().includes(searchTerm) ||
            item.owner.toLowerCase().includes(searchTerm)
        );
    }
    
    return filtered;
};

const createContent = () => {
    
    content.innerHTML = '';
    
    const filteredCourses = getFilteredCourses();
    
    if (filteredCourses.length === 0) {
        const noResults = document.createElement('div');
        noResults.className = 'no-results';
        noResults.innerHTML = `
            <h3>No courses found</h3>
        `;
        content.appendChild(noResults);
        return;
    }
    
    filteredCourses.forEach((item) => {
        const container = document.createElement('div');
        container.className = 'content__container';
        
        const category = names.find(el => el.id === item.course_id);
        console.log(category)
        container.innerHTML = `
            <img class="content__img" src="./static/${item.img}.jpg" alt="${item.name}">
            <div class="content__info">
            <h6 style='background:${category.color}' class="content__category">${category.name}</h6>
                <h4 class="content__name">${item.name}</h4>
                <span class="content__price">$${item.price}</span>
                <p class="content__owner">${item.owner}</p>
            </div>
        `;
        
        content.appendChild(container);
    });
    
};

const updateContent = () => {
    createContent();
};

const addAllButton = () => {
    const allButton = document.createElement('button');
    allButton.className = 'category__btn All active';
    allButton.dataset.category = 'All';
    allButton.textContent = 'All';
    nav.prepend(allButton);
};

nav.addEventListener('click', (e) => {
    if (e.target.classList.contains('category__btn')) {
        document.querySelectorAll('.category__btn').forEach(btn => {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');
        
        currentFilter = e.target.dataset.category;
        updateContent();
    }
});

searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    
    clearTimeout(searchInput.timeout);
    searchInput.timeout = setTimeout(() => {
        updateContent();
    }, 300);
});

searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        updateContent();
    }
});



const init = () => {
    addAllButton();
    createNav();
    if (!searchInput.classList.contains('clear-added')) {
        searchInput.classList.add('clear-added');
    }
    createContent();
};

// Запуск когда DOM загружен
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}