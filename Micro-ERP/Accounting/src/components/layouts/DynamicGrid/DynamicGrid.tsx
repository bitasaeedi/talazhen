import { useMemo } from 'react'

//MRT Imports
import {
    MaterialReactTable,
    useMaterialReactTable,
    type MRT_ColumnDef,
    MRT_GlobalFilterTextField,
    MRT_ToggleFiltersButton,
} from 'material-react-table'

//Material UI Imports
import { Box, Button, ListItemIcon, MenuItem, lighten } from '@mui/material'

//Icons Imports
import { AccountCircle, Send } from '@mui/icons-material'

//Mock Data
import { data } from './makeData'
import Loading from '@/components/shared/Loading'

export type Employee = {
    firstName: string
    lastName: string
    email: string
    jobTitle: string
    salary: number
    startDate: string
    signatureCatchPhrase: string
    avatar: string
}

// type GridProps ={
//   urlName:string
// }
const DynamicGrid = ({ columnsTitle , loading }) => {
    console.log('my columns', columnsTitle)

    const columns = useMemo<MRT_ColumnDef<Employee>[]>(
        () => [
            {
                id: columnsTitle?.entityName || 'rules',
                header: columnsTitle?.entityName,
                columns: (columnsTitle || [])
                    .filter((col) => !col.isHidden)
                    .map((col) => ({
                        accessorKey: col.name || 'unknown',
                        header: col.title || 'بدون عنوان',
                        muiTableBodyCellProps: {
                            sx: {
                                textAlign: 'right',
                            },
                        },
                        size: 120,
                    })),
            },
            // {
            //     id: 'id',
            //     header: 'Job Info',
            //     columns: [
            //         {
            //             accessorKey: 'salary',
            //             header: 'Salary',
            //             size: 50,
            //             Cell: ({ cell }) => (
            //                 <Box
            //                     component="span"
            //                     sx={(theme) => ({
            //                         backgroundColor:
            //                             cell.getValue<number>() < 50_000
            //                                 ? theme.palette.error.dark
            //                                 : cell.getValue<number>() >=
            //                                         50_000 &&
            //                                     cell.getValue<number>() < 75_000
            //                                   ? theme.palette.warning.dark
            //                                   : theme.palette.success.dark,
            //                         borderRadius: '0.25rem',
            //                         color: '#fff',
            //                         maxWidth: '9ch',
            //                         p: '0.25rem',
            //                     })}
            //                 >
            //                     {cell
            //                         .getValue<number>()
            //                         ?.toLocaleString?.('en-US', {
            //                             style: 'currency',
            //                             currency: 'USD',
            //                             minimumFractionDigits: 0,
            //                             maximumFractionDigits: 0,
            //                         })}
            //                 </Box>
            //             ),
            //         },
            //         {
            //             accessorKey: 'jobTitle',
            //             header: 'Job Title',
            //             size: 200,
            //         },
            //         {
            //             accessorFn: (row) => new Date(row.startDate),
            //             id: 'startDate',
            //             header: 'Start Date',
            //             filterVariant: 'date',
            //             filterFn: 'lessThan',
            //             sortingFn: 'datetime',
            //             Cell: ({ cell }) =>
            //                 cell.getValue<Date>()?.toLocaleDateString(),
            //             Header: ({ column }) => (
            //                 <em>{column.columnDef.header}</em>
            //             ),
            //             muiFilterTextFieldProps: {
            //                 sx: {
            //                     minWidth: '100px',
            //                 },
            //             },
            //         },
            //     ],
            // },
        ],
        [columnsTitle],
    )

    const table = useMaterialReactTable({
        columns,
        data, //data must be memoized or stable (useState, useMemo, defined outside of this component, etc.)
        enableColumnFilterModes: false,
        enableColumnOrdering: false,
        enableGrouping: false,
        enableColumnPinning: true,
        enableFacetedValues: false,
        enableRowActions: true,
        enableRowSelection: true,
        initialState: {
            showColumnFilters: false,
            showGlobalFilter: false,
            columnPinning: {
                left: ['mrt-row-expand', 'mrt-row-select'],
                right: ['mrt-row-actions'],
            },
            columnSizing: {
                actions: 60, // ستون action کم میشه
            },
        },
        paginationDisplayMode: 'pages',
        positionToolbarAlertBanner: 'bottom',
        muiSearchTextFieldProps: {
            size: 'small',
            variant: 'outlined',
        },
        muiPaginationProps: {
            color: 'secondary',
            rowsPerPageOptions: [10, 20, 30],
            shape: 'rounded',
            variant: 'outlined',
        },
        // renderDetailPanel: ({ row }) => (
        //     <Box
        //         sx={{
        //             alignItems: 'center',
        //             display: 'flex',
        //             justifyContent: 'space-around',
        //             left: '30px',
        //             maxWidth: '1000px',
        //             position: 'sticky',
        //             width: '100%',
        //             border: '1px solid red',
        //         }}
        //     >
        //         <img
        //             alt="avatar"
        //             height={50}
        //             src={row.original.avatar}
        //             loading="lazy"
        //             style={{ borderRadius: '50%' }}
        //         />
        //         <Box sx={{ textAlign: 'center' }}>
        //             <Typography variant="h4">
        //                 Signature Catch Phrase:
        //             </Typography>
        //             <Typography variant="h1">
        //                 &quot;{row.original.signatureCatchPhrase}&quot;
        //             </Typography>
        //         </Box>
        //     </Box>
        // ),
        renderRowActionMenuItems: ({ closeMenu }) => [
            <MenuItem
                key={0}
                sx={{ m: 0 }}
                onClick={() => {
                    // View profile logic...
                    closeMenu()
                }}
            >
                <ListItemIcon>
                    <AccountCircle />
                </ListItemIcon>
                View Profile
            </MenuItem>,
            <MenuItem
                key={1}
                sx={{ m: 0 }}
                onClick={() => {
                    // Send email logic...
                    closeMenu()
                }}
            >
                <ListItemIcon>
                    <Send />
                </ListItemIcon>
                Send Email
            </MenuItem>,
        ],
        renderTopToolbar: ({ table }) => {
            const handleDeactivate = () => {
                table.getSelectedRowModel().flatRows.map((row) => {
                    alert('deactivating ' + row.getValue('name'))
                })
            }

            const handleActivate = () => {
                table.getSelectedRowModel().flatRows.map((row) => {
                    alert('activating ' + row.getValue('name'))
                })
            }

            return (
                <Box
                    sx={(theme) => ({
                        backgroundColor: lighten(
                            theme.palette.background.default,
                            0.05,
                        ),
                        display: 'flex',
                        gap: '0.5rem',
                        p: '8px',
                        justifyContent: 'space-between',
                    })}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            gap: '0.5rem',
                            alignItems: 'center',
                        }}
                    >
                        {/* import MRT sub-components */}
                        <MRT_GlobalFilterTextField table={table} />
                        <MRT_ToggleFiltersButton table={table} />
                    </Box>
                    <Box>
                        <Box sx={{ display: 'flex', gap: '0.5rem' }}>
                            <Button
                                color="success"
                                variant="contained"
                                onClick={handleDeactivate}
                            >
                                insert
                            </Button>
                            <Button
                                color="error"
                                disabled={!table.getIsSomeRowsSelected()}
                                variant="contained"
                                onClick={handleDeactivate}
                            >
                                Deactivate
                            </Button>
                            <Button
                                color="success"
                                disabled={!table.getIsSomeRowsSelected()}
                                variant="contained"
                                onClick={handleActivate}
                            >
                                Activate
                            </Button>
                        </Box>
                    </Box>
                </Box>
            )
        },
    })

  return (
        <>
            {loading ? (
                <Loading loading={loading} />
            ) : (
               <MaterialReactTable table={table} />
            )}
        </>
    )
}

export default DynamicGrid
