function PaginationBar({photosPagination, onNext, onPrev, setPerPageChange}){
    return(
        <>
            <div className="paginationGroup">
                
                <p>Total: <b>{photosPagination.total_results}</b></p>

                <div className="paginationCenter">
                    {photosPagination.prev_page && <button onClick={onPrev}>left</button>}
                    {photosPagination.next_page && <button onClick={onNext}>right</button>}
                </div>

                <select value={photosPagination.per_page} onChange={(e) => setPerPageChange(e.target.value)}>
                    <option value={10}>10/page</option>
                    <option value={15}>15/page</option>
                    <option value={20}>20/page</option>
                    <option value={25}>25/page</option>
                    <option value={30}>30/page</option>
                </select>

            </div>
        </>
    )
}

export default PaginationBar;