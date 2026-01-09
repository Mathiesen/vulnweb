document.addEventListener('DOMContentLoaded', function() {
    console.log('VulnShop loaded');
    
    const searchForm = document.querySelector('form[action="/products"]');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            console.log('Search form submitted');
        });
    }
});
