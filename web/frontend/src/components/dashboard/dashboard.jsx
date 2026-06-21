import React from 'react'
import StatsGrid from './statsGrid'
import ChartSection from './chartSection'
import TableSection from './tableSection'
import ActivityFeed from './activityFeed'
const DashBoard = () => {
  return (
    <div className='space-y-6'>
        {/* Stats grid */}
        <StatsGrid/>

        {/* <ChartSection/> */}

        <div className='grid grid-cols-1 xl:grid-cols-3 gap-6'>
          {/* <div className='xl:col-span-2'>
            <TableSection/>
          </div> */}
          <div className=''>
            <ActivityFeed/>
          </div>
        </div>
    </div>
  )
}

export default DashBoard;