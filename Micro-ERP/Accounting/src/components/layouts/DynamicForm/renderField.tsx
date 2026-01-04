// type FieldType =
//     | 'Guid'
//     | 'Int32'
//     | 'Boolean'
//     | 'String'
//     | 'HttpMethodEnum'
//     | 'Nullable`1'

import { Checkbox, Input, Select } from '@/components/ui'

export function renderField(field) {
    if (!field) return null

    if (field?.isHidden) {
        // dont show hidden items
        return null
    }
    return (
        <div className="flex flex-col mb-3">
            {(() => {
                switch (field.typeProperty) {
                    case 'Int32':
                        return (
                            <>
                                <div>
                                    {' '}
                                    {field.title} :{field.typeProperty}
                                </div>
                                <Input type="number" />
                            </>
                        )

                    case 'Boolean':
                        return (
                            <div className="flex gap-3 align-middle flex-row-reverse mt-6">
                                <div>
                                    {field.title} :{field.typeProperty}
                                </div>
                                <Checkbox checked />
                            </div>
                        )

                    case 'String':
                        return (
                            <>
                                <div>
                                    {' '}
                                    {field.title} :{field.typeProperty}
                                </div>
                                <Input />
                            </>
                        )

                    case 'HttpMethodEnum':
                        return (
                            <>
                                <div>
                                    {' '}
                                    {field.title} :{field.typeProperty}
                                </div>
                                <Select
                                    isSearchable={false}
                                    defaultValue={{
                                        label: '12',
                                        value: '12',
                                    }}
                                    options={[
                                        {
                                            value: '12.00 AM',
                                            label: '12.00 AM',
                                        },
                                        { value: '1.00 AM ', label: '1.00 AM' },
                                        { value: '2.00 AM ', label: '2.00 AM' },
                                    ]}
                                />
                            </>
                        )

                    case 'Nullable`1':
                        return (
                            <>
                                <div>
                                    {' '}
                                    {field.title} :{field.typeProperty}
                                </div>
                                <Input type="number" />
                            </>
                        )

                    default:
                        return null
                }
            })()}
        </div>
    )
}
